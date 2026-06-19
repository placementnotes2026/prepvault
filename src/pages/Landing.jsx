import { OWNER } from '../data/owner'
import Logo from '../components/Logo'

const FEATURES = [
  { ic: '📖', h: 'Read-first design', p: 'A clean reader that keeps content in focus. Notes, PYQs, and company papers in one smooth flow.' },
  { ic: '🏢', h: 'Company-wise papers', p: 'Top 20 VLSI companies — real interview and test questions grouped by company.' },
  { ic: '🔒', h: 'Protected content', p: 'Notes are read-only. Copy and casual screenshots are blocked to keep content safe.' },
  { ic: '🔍', h: 'Fast search', p: 'Type a topic, subject, or company and find it instantly.' },
]

const TOPICS = [
  ['Verilog', 'HDL'], ['Digital IC', 'Design'], ['RTL to GDS', 'PnR'],
  ['Testing & Verification', 'DFT'], ['Low Power Design', 'Power'], ['STA', 'Timing'],
  ['FIFO', 'Memory'], ['CDC', 'Async'], ['RISC-V', 'Processor'],
  ['Frequency Divider', 'Clocking'], ['Digital Electronics', 'Basics'], ['COA', 'Architecture'],
]

export default function Landing({ onAuth }) {
  return (
    <div>
      <nav className="land-nav">
        <Logo />
        <div className="links">
          <a href="#features">Features</a>
          <a href="#topics">Topics</a>
          <a href="#author">About</a>
          <button className="nav-cta" onClick={() => onAuth('login')}>Sign in</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-tag">📚 Placement prep, all in one place</div>
        <h1>Notes, PYQs and <em>company papers</em> — all right here.</h1>
        <p className="lead">Curated VLSI placement notes made for reading. Sign in, pick a topic, and start studying. No distractions — just content that helps you crack interviews.</p>
        <div className="hero-btns">
          <button className="big-btn primary" onClick={() => onAuth('signup')}>Get started — free</button>
          <button className="big-btn ghost2" onClick={() => onAuth('login')}>I already have an account</button>
        </div>
        <div className="hero-stats">
          <div className="s"><b>12+</b><span>Topic notes</span></div>
          <div className="s"><b>20</b><span>VLSI companies</span></div>
          <div className="s"><b>PYQs</b><span>Solved questions</span></div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="section-head"><div className="eb">Why PrepVault</div><h2>Built for studying, nothing else.</h2></div>
        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <div className="feat" key={i}>
              <div className="ic">{f.ic}</div>
              <h3>{f.h}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="topics">
        <div className="section-head"><div className="eb">Covered</div><h2>Topics you'll find</h2></div>
        <div className="topic-tags">
          {TOPICS.map(([t, tag], i) => (
            <div className="tt" key={i}><b>{tag}</b> · {t}</div>
          ))}
        </div>
      </section>

      <section className="section" id="author">
        <div className="section-head"><div className="eb">About the author</div><h2>Who made this</h2></div>
        <div className="author">
          <div className="avatar">RK</div>
          <div className="info">
            <h3>{OWNER.name}</h3>
            <div className="edu">
              <span>{OWNER.btech}</span>
              <span>{OWNER.mtech}</span>
            </div>
            <p>{OWNER.tagline}</p>
          </div>
        </div>
      </section>

      <div className="cta-band">
        <h2>Start studying today.</h2>
        <p>Create a free account, sign in, and read all the notes.</p>
        <button className="big-btn primary" onClick={() => onAuth('signup')}>Create free account</button>
      </div>

      <footer className="land-foot">
        <span>© 2026 PrepVault — by {OWNER.name}</span>
        <span>NIT Patna · IIT Bombay</span>
      </footer>
    </div>
  )
}
