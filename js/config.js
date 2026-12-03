/* =====================================================================
 *  ★ ตั้งค่าการเชื่อมต่อ Supabase — แก้ไขเฉพาะ 2 บรรทัดนี้ ★
 *  หาได้จาก Supabase Dashboard → Project Settings → API
 *  (anon key เปิดเผยได้ ความปลอดภัยควบคุมด้วย Row Level Security ใน schema.sql)
 * ===================================================================== */
export const SUPABASE_URL = 'https://tkklsupaxezxnxpacidk.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_Ji9G34XqBU8-zHAyRRevQQ_IIWtUuUz';

/* ---------------------------------------------------------------------
 *  ค่าตั้งค่าอื่นๆ (แก้ไขได้ตามต้องการ)
 * ------------------------------------------------------------------- */
export const STORAGE_BUCKET = 'sdc-inspection-images';

/** schema ที่เก็บตาราง stores / inspections (แยกจากตารางอื่นใน public)
 *  ต้องเพิ่มใน Supabase → Project Settings → Data API → Exposed schemas ด้วย */
export const DB_SCHEMA = 'sdc_inspection';

/** ชั้นของร้านค้า (สาขาศรีนครินทร์) — ชั้น = ส่วนหน้า "-" ของรหัสร้าน เช่น B1-472 (เพิ่ม/ลดได้
 *  ⚠ ถ้าเปลี่ยน ต้องแก้ constraint stores_code_floor_chk ใน supabase/schema.sql ให้ตรงด้วย) */
export const FLOORS = ['B1', 'G', '2', '3', '4'];

/** จำนวนร้านต่อหน้า (การแบ่งหน้า) */
export const PAGE_SIZE = 10;

/** ตัวเลือก "ปัญหาที่พบ"
 *  ⚠ ผูกกับการคำนวณ Dashboard/เปรียบเทียบ (หนู, แมลงสาบ, หนู-แมลงสาบ) และ check ใน supabase/schema.sql
 *    ถ้าจะเพิ่มชนิดใหม่ ดูหัวข้อ "แก้ไขตัวเลือกปัญหา/วิธีแก้ไข" ใน README */
export const PROBLEM_OPTIONS = ['หนู', 'แมลงสาบ', 'หนู-แมลงสาบ', 'ไม่พบปัญหา'];
export const NO_PROBLEM = 'ไม่พบปัญหา';

/** ตัวเลือก "วิธีการแก้ไขปัญหา" — เพิ่ม/ลบ/แก้ชื่อได้ที่นี่ไฟล์เดียว (ฐานข้อมูลไม่ล็อกค่า)
 *  ให้ 'อื่นๆ' (OTHER_SOLUTION) อยู่ท้ายสุดเสมอ — เลือกแล้วบังคับกรอกรายละเอียด
 *  แก้ชื่อตัวเลือกเดิม: บันทึกเก่ายังเก็บชื่อเดิม (Dashboard นับแยกตามชื่อ) */
export const SOLUTION_OPTIONS = ['หยอดเจล', 'วางกรงดักหนู', 'วางถาดกาวดักหนู', 'โยนยาเบื่อหนู', 'อื่นๆ'];
export const OTHER_SOLUTION = 'อื่นๆ';

/** การบีบอัดรูปภาพฝั่ง Client */
export const IMAGE_OPTIONS = {
  maxDim: 1280,        // ด้านยาวสุด (px)
  quality: 0.6,        // คุณภาพเริ่มต้น
  minQuality: 0.4,     // คุณภาพต่ำสุดที่ยอมรับ
  targetBytes: 200 * 1024, // เป้าหมายขนาดไฟล์ต่อรูป (~200KB)
};
export const MAX_PHOTOS = 5;
