-- =====================================================================
--  SDC Shop inspection (สาขาศรีนครินทร์) — Supabase schema (schema: sdc_inspection)
--  วิธีใช้: Supabase Dashboard → SQL Editor → New query → วางทั้งไฟล์ → Run
--  (รันซ้ำได้อย่างปลอดภัย)
-- =====================================================================

create extension if not exists pgcrypto;

-- ตารางของระบบนี้อยู่ใน schema แยก "sdc_inspection" (ไม่ปนกับ public และไม่ใช้ร่วมกับ shop_inspection ของบางแค)
-- ⚠ หลังรันไฟล์นี้: Project Settings → Data API → Exposed schemas → เพิ่ม "sdc_inspection"
create schema if not exists sdc_inspection;
grant usage on schema sdc_inspection to anon, authenticated, service_role;
alter default privileges in schema sdc_inspection
  grant select, insert, update, delete on tables to anon, authenticated, service_role;

-- ---------------------------------------------------------------------
-- ตารางร้านค้า
-- ---------------------------------------------------------------------
create table if not exists sdc_inspection.stores (
  id          uuid primary key default gen_random_uuid(),
  store_code  text not null unique,
  store_name  text not null,
  -- ชั้น = ส่วนหน้า "-" ของรหัสร้าน (B1, G, 2, 3, 4) เช่น B1-472 → B1
  floor       text generated always as (upper(split_part(store_code, '-', 1))) stored,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint stores_code_floor_chk check (store_code ~* '^(B1|G|[2-4])-[0-9]{3}$')
);
create index if not exists stores_floor_idx on sdc_inspection.stores (floor);

-- ---------------------------------------------------------------------
-- ตารางบันทึกการตรวจ
-- ---------------------------------------------------------------------
create table if not exists sdc_inspection.inspections (
  id               uuid primary key default gen_random_uuid(),
  store_id         uuid not null references sdc_inspection.stores (id) on delete restrict,
  store_code       text not null,          -- snapshot ณ เวลาที่ตรวจ
  store_name       text not null,          -- snapshot ณ เวลาที่ตรวจ
  problem          text not null
                   check (problem in ('หนู', 'แมลงสาบ', 'หนู-แมลงสาบ', 'ไม่พบปัญหา')),
  solution_method  text,                  -- ตัวเลือกกำหนดใน js/config.js (SOLUTION_OPTIONS) — ไม่ล็อกค่าในฐานข้อมูล
  solution_detail  text,
  image_urls       text[] not null default '{}',
  signature_url    text,
  inspector_name   text,
  remarks          text,
  created_at       timestamptz not null default now(),   -- วันที่และเวลาที่บันทึก (อัตโนมัติ)
  constraint inspections_solution_chk
    check (problem = 'ไม่พบปัญหา' or solution_method is not null),
  constraint inspections_images_chk
    check (coalesce(array_length(image_urls, 1), 0) <= 5)
);
-- วิธีแก้ไขปัญหา: เพิ่ม/แก้ตัวเลือกได้ที่ js/config.js ไฟล์เดียว
-- (ลบ check เดิมที่ล็อกค่าไว้ ในกรณีที่เคยรัน schema.sql เวอร์ชันก่อนแล้ว — รันซ้ำได้ปลอดภัย)
alter table sdc_inspection.inspections drop constraint if exists inspections_solution_method_check;

create index if not exists inspections_created_idx on sdc_inspection.inspections (created_at desc);
create index if not exists inspections_store_idx   on sdc_inspection.inspections (store_id, created_at desc);

-- updated_at อัตโนมัติ
create or replace function sdc_inspection.set_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists stores_updated_at on sdc_inspection.stores;
create trigger stores_updated_at before update on sdc_inspection.stores
  for each row execute function sdc_inspection.set_updated_at();

-- บังคับ created_at = เวลาเซิร์ฟเวอร์เสมอ (ป้องกันการปลอมเวลา)
create or replace function sdc_inspection.force_created_at() returns trigger
language plpgsql as $$ begin new.created_at = now(); return new; end $$;
drop trigger if exists inspections_created_at on sdc_inspection.inspections;
create trigger inspections_created_at before insert on sdc_inspection.inspections
  for each row execute function sdc_inspection.force_created_at();

-- ---------------------------------------------------------------------
-- Row Level Security
--   anon (พนักงานหน้างาน)      : อ่านร้าน Active, เพิ่ม/อ่านบันทึกการตรวจ
--   authenticated (Admin)      : จัดการทุกอย่าง
--   ⚠ ปิด "Allow new users to sign up" ใน Authentication เพื่อให้มีเฉพาะ Admin ที่สร้างเอง
-- ---------------------------------------------------------------------
grant select, insert, update, delete on all tables in schema sdc_inspection to anon, authenticated, service_role;

alter table sdc_inspection.stores      enable row level security;
alter table sdc_inspection.inspections enable row level security;

drop policy if exists stores_select_anon on sdc_inspection.stores;
drop policy if exists stores_admin_all   on sdc_inspection.stores;
create policy stores_select_anon on sdc_inspection.stores
  for select to anon using (is_active);
create policy stores_admin_all on sdc_inspection.stores
  for all to authenticated using (true) with check (true);

drop policy if exists inspections_select on sdc_inspection.inspections;
drop policy if exists inspections_insert on sdc_inspection.inspections;
drop policy if exists inspections_update on sdc_inspection.inspections;
drop policy if exists inspections_delete on sdc_inspection.inspections;
create policy inspections_select on sdc_inspection.inspections
  for select to anon, authenticated using (true);
create policy inspections_insert on sdc_inspection.inspections
  for insert to anon, authenticated
  with check (exists (select 1 from sdc_inspection.stores s where s.id = store_id and s.is_active));
create policy inspections_update on sdc_inspection.inspections
  for update to authenticated using (true) with check (true);
create policy inspections_delete on sdc_inspection.inspections
  for delete to authenticated using (true);

-- ---------------------------------------------------------------------
-- Storage: bucket รูปภาพ + ลายเซ็น (public read, จำกัดขนาด/ชนิดไฟล์)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('sdc-inspection-images', 'sdc-inspection-images', true, 2097152,
        array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "sdc inspection images read"   on storage.objects;
drop policy if exists "sdc inspection images upload" on storage.objects;
drop policy if exists "sdc inspection images delete" on storage.objects;
create policy "sdc inspection images read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'sdc-inspection-images');
create policy "sdc inspection images upload" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'sdc-inspection-images'
              and (storage.foldername(name))[1] in ('photos', 'signatures'));
create policy "sdc inspection images delete" on storage.objects
  for delete to authenticated using (bucket_id = 'sdc-inspection-images');

-- ---------------------------------------------------------------------
-- ข้อมูลร้านค้า: นำเข้าไฟล์ supabase/stores-import.csv
--   (Table Editor → stores → Insert → Import data from CSV)
--   หรือใช้ปุ่ม "นำเข้า CSV" ในหน้า stores.html
-- ---------------------------------------------------------------------
