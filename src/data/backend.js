// ==========================================================
//  BACKEND — Supabase (auth + storage + database)
// ==========================================================
import { supabase } from './supabase'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL

// ---- 1. LOGIN ----
export async function handleLogin(email, pass) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass })
  if (error) return { ok: false, message: error.message }
  const role = data.user.email === ADMIN_EMAIL ? 'admin' : 'student'
  return { ok: true, user: { name: data.user.email.split('@')[0], email: data.user.email, role } }
}

// ---- 2. SIGNUP ----
export async function handleSignup(name, email, pass) {
  const { data, error } = await supabase.auth.signUp({
    email, password: pass,
    options: { data: { full_name: name } },
  })
  if (error) return { ok: false, message: error.message }
  const role = email === ADMIN_EMAIL ? 'admin' : 'student'
  return { ok: true, user: { name, email, role } }
}

// ---- 3. LOGOUT ----
export async function handleLogout() {
  await supabase.auth.signOut()
}

// ---- 4. FETCH ALL NOTES (from database) ----
export async function fetchNotes() {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) { console.error(error); return [] }
  return data
}

// ---- 5. UPLOAD NOTE (admin only) ----
export async function uploadNote(meta, files) {
  try {
    const file = files[0]
    const ext = file.name.split('.').pop()
    const path = `${meta.section}/${Date.now()}-${file.name.replace(/\s+/g, '_')}`

    const { error: upErr } = await supabase.storage
      .from('notes')
      .upload(path, file, { upsert: false })
    if (upErr) return { ok: false, message: upErr.message }

    const { data: urlData } = supabase.storage.from('notes').getPublicUrl(path)

    const { error: dbErr } = await supabase.from('notes').insert({
      title: meta.title,
      section: meta.section,
      subject: meta.subject,
      company: meta.company || null,
      type: ext.toLowerCase() === 'pdf' ? 'PDF' : 'IMAGE',
      file_path: path,
      file_url: urlData.publicUrl,
      pages: meta.pages || 1,
    })
    if (dbErr) return { ok: false, message: dbErr.message }

    return { ok: true }
  } catch (e) {
    return { ok: false, message: e.message }
  }
}

// ---- 6. DOWNLOAD URL (admin only) ----
export async function getDownloadUrl(filePath) {
  const { data } = supabase.storage.from('notes').getPublicUrl(filePath)
  return data.publicUrl
}
