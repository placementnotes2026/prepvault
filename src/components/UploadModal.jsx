import { useState } from 'react'
import { uploadNote } from '../data/backend'
import { useToast } from '../components/Toast'

export default function UploadModal({ onClose }) {
  const toast = useToast()
  const [title, setTitle] = useState('')
  const [section, setSection] = useState('notes')
  const [subject, setSubject] = useState('Verilog')
  const [company, setCompany] = useState('')
  const [files, setFiles] = useState([])

  const pick = (e) => setFiles([...e.target.files])

  const submit = async () => {
    if (!title) { toast('Enter a title'); return }
    if (!files.length) { toast('Choose a file'); return }
    const meta = {
      title, section, subject, company,
      type: files[0].type.includes('pdf') ? 'PDF' : 'IMAGE',
    }
    const res = await uploadNote(meta, files)
    if (res.ok) { toast('Uploaded ✓ (goes live once backend is connected)'); onClose() }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target.className === 'modal-overlay' && onClose()}>
      <div className="modal">
        <h2>Upload notes</h2>
        <p className="msub">PDF or images both work. Connect this form to your backend.</p>

        <div className="field">
          <label>Title</label>
          <input type="text" placeholder="e.g. Static Timing Analysis" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="field">
          <label>Section</label>
          <select value={section} onChange={e => setSection(e.target.value)}>
            <option value="notes">Notes</option>
            <option value="pyq">PYQ</option>
            <option value="company">Company paper</option>
          </select>
        </div>
        <div className="field">
          <label>Subject</label>
          <select value={subject} onChange={e => setSubject(e.target.value)}>
            {['Verilog','Digital IC','RTL to GDS','Testing & Verification','Low Power Design','STA','FIFO','CDC','RISC-V','Frequency Divider','Digital Electronics','COA'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        {section === 'company' && (
          <div className="field">
            <label>Company name</label>
            <input type="text" placeholder="e.g. NVIDIA" value={company} onChange={e => setCompany(e.target.value)} />
          </div>
        )}
        <div className="field">
          <label>File (PDF or images)</label>
          <input id="upFile" type="file" accept=".pdf,image/*" multiple style={{ display: 'none' }} onChange={pick} />
          <div className="drop" onClick={() => document.getElementById('upFile').click()}>
            <strong>Click to choose</strong> PDF or images<br />
            <span>{files.length ? files.map(f => f.name).join(', ') : 'No file selected'}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn ghost full" onClick={onClose}>Cancel</button>
          <button className="btn full" onClick={submit}>Upload</button>
        </div>
      </div>
    </div>
  )
}
