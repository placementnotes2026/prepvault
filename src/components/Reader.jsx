import { useEffect } from 'react'
import { useToast } from '../components/Toast'

export default function Reader({ doc, user, isAdmin, onClose, onShield }) {
  const toast = useToast()

  // build inner content based on type
  let content = doc.body || ''
  if (doc.type === 'PDF' && doc.url) {
    content = `<iframe class="pdfframe" src="${doc.url}#toolbar=0"></iframe>`
  } else if (doc.type === 'IMAGE' && doc.images) {
    content = doc.images.map(u => `<img class="page" src="${u}" />`).join('')
  }

  const download = () => {
    if (!isAdmin) { toast('Download is for admin only'); return }
    toast('Download (demo) — backend will return a signed URL')
  }

  // blur on tab switch
  useEffect(() => {
    const onVis = () => { if (document.hidden) onShield() }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [onShield])

  return (
    <div className="reader no-select" onContextMenu={e => e.preventDefault()}>
      <div className="reader-bar">
        <div className="title">{doc.title}</div>
        <div className="reader-actions">
          <button className={`dl-btn ${isAdmin ? '' : 'locked'}`} onClick={download} disabled={!isAdmin}>
            {isAdmin ? '⬇ Download' : '🔒 Read only'}
          </button>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>
      </div>
      <div className="reader-scroll">
        <div className="sheet" data-wm={user?.email || ''}>
          <h2>{doc.title}</h2>
          <div className="doc-meta">{doc.subject} · {doc.pages} pages · {doc.tag}</div>
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      </div>
    </div>
  )
}
