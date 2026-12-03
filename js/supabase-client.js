import { SUPABASE_URL, SUPABASE_ANON_KEY, DB_SCHEMA } from './config.js?v=sdc-4';

/** true เมื่อผู้ใช้ใส่ค่า URL/KEY จริงใน config.js แล้ว */
export const isConfigured =
  !!SUPABASE_URL && !!SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes('YOUR-') && !SUPABASE_ANON_KEY.includes('YOUR-');

/* ---------- จดจำการเข้าสู่ระบบ ----------
 * ติ๊ก "จดจำ" (ค่าเริ่มต้น) → เก็บ session ใน localStorage: เปิดครั้งหน้าเข้าได้เลย จนกว่าจะกด "ออกจากระบบ"
 * ไม่ติ๊ก → เก็บใน sessionStorage: หายเมื่อปิดเบราว์เซอร์/แอป
 * (ไม่เก็บรหัสผ่าน — เก็บเฉพาะ session token ของ Supabase ที่ต่ออายุอัตโนมัติ) */
const REMEMBER_KEY = 'sdc_rememberLogin';
export function rememberLogin() {
  try { return localStorage.getItem(REMEMBER_KEY) !== '0'; } catch { return true; }
}
function setRememberLogin(on) {
  try { localStorage.setItem(REMEMBER_KEY, on ? '1' : '0'); } catch { /* ignore */ }
}
const safe = (fn) => { try { return fn(); } catch { return null; } };
const authStorage = {
  getItem: (k) => safe(() => sessionStorage.getItem(k)) ?? safe(() => localStorage.getItem(k)),
  setItem: (k, v) => {
    const [keep, drop] = rememberLogin() ? [localStorage, sessionStorage] : [sessionStorage, localStorage];
    safe(() => keep.setItem(k, v)); safe(() => drop.removeItem(k));
  },
  removeItem: (k) => { safe(() => localStorage.removeItem(k)); safe(() => sessionStorage.removeItem(k)); },
};

/** ตั้งค่าช่องติ๊ก #rememberLogin ในฟอร์มล็อกอินตามค่าที่เลือกไว้ครั้งก่อน */
export function initRememberBox() {
  const box = document.getElementById('rememberLogin');
  if (box) box.checked = rememberLogin();
}

/** Supabase client (null ถ้ายังไม่ได้ตั้งค่า หรือโหลดไลบรารีไม่สำเร็จ) */
export const sb = isConfigured && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storage: authStorage },
      db: { schema: DB_SCHEMA },
    })
  : null;

export async function getSession() {
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  return data.session || null;
}

export async function signIn(email, password, remember = true) {
  if (!sb) throw new Error('ยังไม่ได้ตั้งค่า Supabase');
  setRememberLogin(remember);
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.session;
}

export async function signOut() {
  if (sb) await sb.auth.signOut();
}

/** แสดงสถานะ Admin ในแถบด้านบน (slot #authSlot) */
export async function renderAuthChip() {
  const slot = document.getElementById('authSlot');
  if (!slot) return;
  const session = await getSession();
  if (session) {
    slot.innerHTML = `
      <span class="auth-chip" title="${session.user.email}">
        <span class="dot"></span>Admin
      </span>
      <button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">ออกจากระบบ</button>`;
    slot.querySelector('#logoutBtn').addEventListener('click', async () => {
      await signOut();
      location.reload();
    });
  } else {
    slot.innerHTML = `<a class="btn btn-ghost btn-sm" href="stores.html">เข้าสู่ระบบ Admin</a>`;
  }
  return session;
}

/** อัปโหลด Blob ขึ้น Storage แล้วคืน public URL */
export async function uploadBlob(bucket, path, blob, contentType) {
  const { error } = await sb.storage.from(bucket).upload(path, blob, {
    contentType, cacheControl: '31536000', upsert: false,
  });
  if (error) throw error;
  return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

/** ตรวจว่า API มองเห็น schema ของระบบหรือยัง → คืนข้อความเตือน (หรือ null ถ้าปกติ) */
export async function checkSchema() {
  if (!sb) return null;
  const { error, status } = await sb.from('stores').select('id').limit(1);
  if (!error) return null;
  if (status === 406 || error.code === 'PGRST106' || /schema must be|invalid schema/i.test(error.message || '')) {
    return `ยังไม่ได้เปิด schema "${DB_SCHEMA}" ให้ API — ไปที่ Supabase → Project Settings → Data API → Exposed schemas → เพิ่ม ${DB_SCHEMA} แล้วกด Save`;
  }
  if (error.code === '42P01' || error.code === 'PGRST205' || /does not exist|could not find the table/i.test(error.message)) {
    return `ไม่พบตารางใน schema "${DB_SCHEMA}" — กรุณารัน supabase/schema.sql ใน SQL Editor`;
  }
  return null;
}
