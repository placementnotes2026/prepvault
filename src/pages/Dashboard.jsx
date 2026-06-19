import { useState, useMemo, useEffect } from 'react'
import { NOTES, PYQ, COMPANIES, COMPANY_PAPERS } from '../data/content'
import { fetchNotes } from '../data/backend'
import Reader from '../components/Reader'
import UploadModal from '../components/UploadModal'
import Logo from '../components/Logo'
import { useToast } from '../components/Toast'

const SUBJECTS = ['Verilog','Digital IC','RTL to GDS','Testing & Verification','Low Power Design','STA','FIFO','CDC','RISC-V','Frequency Divider','Digital Electronics','COA']

const HEAD = {
  notes:   ['Library', 'All Notes', 'Tap any card to start reading.'],
  pyq:     ['Previous Years', 'PYQs', 'Actual questions from past years.'],
  company: ['Placement', 'Company-wise Papers', 'Real papers from the top VLSI companies.'],
}

export default function Dashboard({ user, onLogout }) {
  const toast = useToast()
  const isAdmin = user?.role === 'admin'

  const [view, setView] = useState('notes')
  const [subjectFilter, setSubjectFilter] = useState(null)
  const [activeCompany, setActiveCompany] = useState(null)
  const [search, setSearch] = useState('')
  const [openDoc, setOpenDoc] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [shield, setShield] = useState(false)
  const [uploaded, setUploaded] = useState([])

  // load notes uploaded to Supabase
  const loadNotes = async () => {
    const rows = await fetchNotes()
    // map DB rows to the same shape the UI uses
    setUploaded(rows.map(r => ({
      id: 'db-' + r.id,
      title: r.title,
      subject: r.subject,
      tag: r.company || r.subject,
      pages: r.pages || 1,
      type: r.type,
      section: r.section,
      company: r.company,
      url: r.type === 'PDF' ? r.file_url : undefined,
      images: r.type === 'IMAGE' ? [r.file_url] : undefined,
      file_path: r.file_path,
    })))
  }
  useEffect(() => { loadNotes() }, [])

  // split uploaded notes by section
  const upNotes = uploaded.filter(u => u.section === 'notes')
  const upPyq = uploaded.filter(u => u.section === 'pyq')
  const upCompany = uploaded.filter(u => u.section === 'company')

  const allDocs = useMemo(
    () => [...NOTES, ...PYQ, ...Object.values(COMPANY_PAPERS).flat(), ...uploaded],
    [uploaded]
  )

  // which items to show
  let items = []
  if (search.trim()) {
    const q = search.toLowerCase()
    items = allDocs.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.subject.toLowerCase().includes(q) ||
      d.tag.toLowerCase().includes(q)
    )
  } else if (view === 'notes') {
    items = [...upNotes, ...NOTES].filter(n => !subjectFilter || n.subject === subjectFilter)
  } else if (view === 'pyq') {
    items = [...upPyq, ...PYQ]
  } else if (view === 'company') {
    if (activeCompany) {
      const fromDb = upCompany.filter(c => c.company === activeCompany)
      items = [...fromDb, ...(COMPANY_PAPERS[activeCompany] || [])]
    } else items = []
  }

  const head = subjectFilter && view === 'notes' && !search
    ? ['Subject', `${subjectFilter} Notes`, `All notes for ${subjectFilter}.`]
    : HEAD[view]

  const goView = (v) => { setView(v); setSubjectFilter(null); setActiveCompany(null); setSearch('') }
  const goSubject = (s) => { setView('notes'); setSubjectFilter(s); setActiveCompany(null); setSearch('') }

  const tryUpload = () => {
    if (!isAdmin) { toast('Only admin can upload'); return }
    setShowUpload(true)
  }

  // block copy/cut + save shortcuts site-wide while logged in
  const onKey = (e) => {
    const k = e.key.toLowerCase()
    if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(k)) { e.preventDefault(); toast('This action is disabled') }
    if (e.key === 'PrintScreen' && openDoc) setShield(true)
  }

  return (
    <div onKeyDown={onKey} onCopy={e => { e.preventDefault(); toast('Copy disabled') }}>
      <header className="top">
        <div className="top-left">
          <Logo />
          <div className="search">🔍 <input placeholder="Search notes, topics, companies…" value={search} onChange={e => setSearch(e.target.value)} /></div>
        </div>
        <div className="top-right">
          <span className={`role-badge ${isAdmin ? '' : 'user'}`}>{isAdmin ? 'ADMIN' : 'STUDENT'}</span>
          <button className="icon-btn" title="Logout" onClick={onLogout}>⏻</button>
        </div>
      </header>

      <div className="layout">
        <nav className="side">
          <div className="nav-group">
            <h3>Library</h3>
            <div className={`nav-item ${view==='notes'&&!subjectFilter?'active':''}`} onClick={() => goView('notes')}><span className="dot" />All Notes</div>
            <div className={`nav-item ${view==='pyq'?'active':''}`} onClick={() => goView('pyq')}><span className="dot" />PYQs</div>
            <div className={`nav-item ${view==='company'?'active':''}`} onClick={() => goView('company')}><span className="dot" />Company-wise</div>
          </div>
          <div className="nav-group">
            <h3>Subjects</h3>
            {SUBJECTS.map(s => (
              <div key={s} className={`nav-item ${subjectFilter===s?'active':''}`} onClick={() => goSubject(s)}><span className="dot" />{s}</div>
            ))}
          </div>
          {isAdmin && (
            <div className="nav-group">
              <h3>Admin</h3>
              <div className="nav-item" onClick={tryUpload}><span className="dot" />＋ Upload notes</div>
            </div>
          )}
        </nav>

        <main>
          <div className="page-head">
            <div>
              <div className="eyebrow">{head[0]}</div>
              <h1>{search ? 'Search results' : head[1]}</h1>
              <p>{search ? `Showing matches for "${search}"` : head[2]}</p>
            </div>
            {isAdmin && <button className="upload-cta" onClick={tryUpload}>＋ Upload notes</button>}
          </div>

          {view === 'company' && !search && (
            <div className="chips">
              {COMPANIES.map(c => (
                <div key={c} className={`chip ${c===activeCompany?'active':''}`} onClick={() => setActiveCompany(c)}>{c}</div>
              ))}
            </div>
          )}

          <div className="grid">
            {view === 'company' && !activeCompany && !search ? (
              <p className="empty">Select a company above 👆</p>
            ) : items.length === 0 ? (
              <p className="empty">Nothing here yet.</p>
            ) : (
              items.map(it => (
                <div className="card" key={it.id} onClick={() => setOpenDoc(it)}>
                  <span className="tag">{it.tag}</span>
                  <span className="ftype">{it.type || 'TEXT'}</span>
                  <h4>{it.title}</h4>
                  <div className="meta"><span>📄 {it.pages} pages</span><span>{it.subject}</span></div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>

      {openDoc && (
        <Reader
          doc={openDoc}
          user={user}
          isAdmin={isAdmin}
          onClose={() => setOpenDoc(null)}
          onShield={() => setShield(true)}
        />
      )}

      {showUpload && <UploadModal onClose={() => { setShowUpload(false); loadNotes() }} />}

      {shield && (
        <div className="shield">
          <h2>Content protected</h2>
          <p>Screenshots and copying are not allowed. Continue to keep reading.</p>
          <button onClick={() => setShield(false)}>Continue reading</button>
        </div>
      )}
    </div>
  )
}
