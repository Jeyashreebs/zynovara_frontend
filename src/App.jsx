import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  Activity, ArrowRight, BrainCircuit, ChevronRight, FlaskConical,
  HeartPulse, Menu, Microscope, ShieldCheck, Stethoscope, TrendingUp, X,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const products = [
  { id: 'signal-management', name: 'Signal Management', category: 'Pharmacovigilance', icon: Activity, description: 'Intelligent signal detection and evaluation across global safety data.', features: ['Automated signal detection', 'Evidence-based prioritization', 'Configurable workflows'] },
  { id: 'biomed-literature', name: 'BioMed Literature', category: 'Literature Intelligence', icon: Microscope, description: 'Biomedical literature analysis that identifies relevant scientific and medical evidence.', features: ['Literature monitoring', 'NLP-based extraction', 'Clinical relevance ranking'] },
  { id: 'imdrf-coding', name: 'IMDRF Coding', category: 'Device Safety', icon: HeartPulse, description: 'Standardized medical device complaint coding with consistent, auditable outputs.', features: ['IMDRF terminology', 'Automated classification', 'Quality review tools'] },
  { id: 'regintel', name: 'RegIntel', category: 'Regulatory Intelligence', icon: ShieldCheck, description: 'A connected view of healthcare regulations, changes, and compliance obligations.', features: ['Global tracking', 'Change monitoring', 'Compliance dashboards'] },
]

const solutions = [
  { title: 'Drug Safety Analytics', text: 'Uncover patterns and emerging risks across pharmaceutical safety data.' },
  { title: 'Pharmacovigilance', text: 'Streamline case processing, signal detection, and safety monitoring.' },
  { title: 'Medical Device Safety', text: 'Strengthen post-market surveillance and complaint management.' },
  { title: 'Vaccine Safety Monitoring', text: 'Monitor population-level safety signals with timely, evidence-based insight.' },
  { title: 'Regulatory Intelligence', text: 'Turn evolving regulations into clear, actionable organizational priorities.' },
  { title: 'AI & Machine Learning', text: 'Apply responsible AI to accelerate analysis and improve decisions.' },
  { title: 'Adverse Event Analytics', text: 'Transform unstructured reports into consistent, decision-ready evidence.' },
  { title: 'Healthcare Data Analytics', text: 'Convert complex healthcare data into measurable operational outcomes.' },
]

const blogs = [
  { slug: 'ai-transforming-pharmacovigilance', title: 'How AI is Transforming Pharmacovigilance', category: 'Artificial Intelligence', date: '12 Jun 2026', description: 'A practical look at how intelligent automation is improving signal detection and safety workflows.', color: '#087F70' },
  { slug: 'building-trust-in-medical-device-data', title: 'Building Trust in Medical Device Safety Data', category: 'Medical Devices', date: '28 May 2026', description: 'Why traceable coding and quality evidence matter across the product lifecycle.', color: '#102A43' },
  { slug: 'regulatory-intelligence-operational', title: 'Making Regulatory Intelligence Operational', category: 'Regulatory Intelligence', date: '16 May 2026', description: 'How organizations can move from regulatory awareness to coordinated action.', color: '#42C6B5' },
]

function Logo({ inverse = false }) {
  return (
    <Link to="/" className={`logo ${inverse ? 'logo-inverse' : ''}`} aria-label="Zynovara home">
      <span className="logo-mark"><Stethoscope size={23} /></span>
      <span>ZYNOVARA</span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/solutions">Solutions</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <Link className="button button-small" to="/contact">Contact Us</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo inverse />
          <p className="footer-about">Intelligent healthcare technology for safer decisions across the pharmaceutical and medical device ecosystem.</p>
        </div>
        <div>
          <h4>Products</h4>
          {products.map(p => <Link key={p.id} to={`/products/${p.id}`}>{p.name}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link><Link to="/solutions">Solutions</Link><Link to="/blog">Insights</Link><Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="mailto:hello@zynovara.com">hello@zynovara.com</a>
          <a href="tel:+18005550142">+1 800 555 0142</a>
          <p>Healthcare Innovation Centre<br />United States</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 ZYNOVARA. All rights reserved.</span>
        <span><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></span>
      </div>
    </footer>
  )
}

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? 'section-title center' : 'section-title'}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow light">Healthcare intelligence, reimagined</span>
            <h1>Elevating Healthcare Through Technology</h1>
            <p>Transforming healthcare safety through artificial intelligence, machine learning, and advanced analytics.</p>
            <div className="hero-actions">
              <Link className="button" to="/solutions">Explore Solutions <ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/contact">Contact Us</Link>
            </div>
          </div>
          <div className="hero-visual" aria-label="Healthcare analytics visualization">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="data-core"><BrainCircuit size={72} /><span>AI Health<br />Intelligence</span></div>
            <div className="metric metric-one"><strong>98.4%</strong><span>Signal precision</span></div>
            <div className="metric metric-two"><strong>24/7</strong><span>Active monitoring</span></div>
          </div>
        </div>
      </section>

      <section className="category-strip">
        <div className="container category-grid">
          {[['Drugs', 'Drug safety intelligence'], ['Medical Devices', 'Post-market surveillance'], ['Vaccines', 'Population safety monitoring'], ['Biologics', 'Lifecycle risk analysis'], ['Cosmetics', 'Safety & compliance']].map(([title, text], i) =>
            <article className="category-card" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p><Link to="/solutions">Read More <ChevronRight size={15} /></Link></article>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container belief-grid">
          <SectionTitle eyebrow="What we believe" title="Intelligence should make healthcare safer." text="We develop technology that helps healthcare organizations understand risk, act with confidence, and improve outcomes." />
          <div className="belief-cards">
            <article><ShieldCheck /><h3>Empowering Organizations</h3><p>Better evidence for better decisions across complex healthcare systems.</p></article>
            <article><BrainCircuit /><h3>Our Mission</h3><p>Revolutionize safety analytics with AI, machine learning, and data intelligence.</p></article>
            <article><TrendingUp /><h3>What Makes Us Different</h3><p>Tailored, scalable solutions designed for the future of healthcare.</p></article>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionTitle eyebrow="Our expertise" title="Comprehensive Safety Analytics" text="A unified platform for detecting, understanding, and communicating healthcare risk." center />
          <div className="analytics-grid">
            {[['Adverse Drug Reaction Analytics', 'Drug Safety'], ['Signal Detection', 'AI Intelligence'], ['Device Surveillance', 'Post-market'], ['Safety Monitoring', '24/7 Oversight'], ['Compliance Analytics', 'Regulatory'], ['Deep Analytics', 'Data Science']].map(([title, tag]) =>
              <article key={title}><span>{tag}</span><h3>{title}</h3><ArrowRight size={20} /></article>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Featured portfolio" title="Purpose-built healthcare products" text="Connected solutions that support safety teams throughout the product lifecycle." />
          <div className="product-grid">
            {products.map(({ id, name, category, description, icon: Icon }) =>
              <article className="product-card" key={id}>
                <div className="product-icon"><Icon /></div><span className="card-tag">{category}</span><h3>{name}</h3><p>{description}</p>
                <Link to={`/products/${id}`}>Know More <ArrowRight size={16} /></Link>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="section insight-section">
        <div className="container">
          <SectionTitle eyebrow="Insights & updates" title="Latest from Zynovara" text="Ideas and perspectives from the teams shaping safer healthcare technology." />
          <div className="blog-grid">
            {blogs.map(blog => <article className="blog-card" key={blog.slug}><div className="blog-art" style={{ background: blog.color }}><FlaskConical /></div><div className="blog-body"><span>{blog.category} · {blog.date}</span><h3>{blog.title}</h3><p>{blog.description}</p><Link to={`/blog/${blog.slug}`}>Read article <ArrowRight size={15} /></Link></div></article>)}
          </div>
        </div>
      </section>
    </>
  )
}

function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="container"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div></section>
}

function Products() {
  return (
    <>
      <PageHero eyebrow="Product portfolio" title="Technology that strengthens safety." text="Purpose-built platforms for evidence generation, risk detection, and regulatory confidence." />
      <section className="section"><div className="container product-grid detail-grid">
        {products.map(({ id, name, category, description, features, icon: Icon }) =>
          <article className="product-card large" key={id}><div className="product-icon"><Icon /></div><span className="card-tag">{category}</span><h3>{name}</h3><p>{description}</p><ul>{features.map(f => <li key={f}><ChevronRight size={14} /> {f}</li>)}</ul><Link to={`/products/${id}`}>View product <ArrowRight size={16} /></Link></article>
        )}
      </div></section>
    </>
  )
}

function ProductDetails() {
  const { id } = useParams()
  const product = products.find(p => p.id === id) || products[0]
  const Icon = product.icon
  return (
    <>
      <PageHero eyebrow={product.category} title={product.name} text={product.description} />
      <section className="section"><div className="container detail-layout">
        <div><SectionTitle eyebrow="Product overview" title="Turn complex safety data into confident action." text={`${product.name} combines modern analytics, configurable workflows, and clear evidence to help teams make faster, better decisions.`} /><ul className="feature-list">{product.features.map(f => <li key={f}><ShieldCheck /> {f}</li>)}</ul></div>
        <aside className="detail-panel"><Icon /><h3>Request a product demo</h3><p>Discover how this solution can support your safety and compliance programs.</p><Link className="button" to="/contact">Enquire Now</Link></aside>
      </div></section>
    </>
  )
}

function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="Connected intelligence for safer healthcare." text="From pharmacovigilance to regulatory strategy, Zynovara supports every stage of healthcare safety." />
      <section className="section"><div className="container solution-grid">{solutions.map((solution, i) => <article key={solution.title}><span>0{i + 1}</span><h3>{solution.title}</h3><p>{solution.text}</p><Link to="/contact">Explore solution <ArrowRight size={15} /></Link></article>)}</div></section>
    </>
  )
}

function BlogPage() {
  const [query, setQuery] = useState('')
  const filtered = blogs.filter(b => `${b.title} ${b.category}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <PageHero eyebrow="Insights" title="Ideas for a safer healthcare future." text="Analysis, perspectives, and practical guidance from Zynovara." />
      <section className="section"><div className="container"><div className="search-row"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search insights..." aria-label="Search insights" /><span>{filtered.length} articles</span></div><div className="blog-grid">{filtered.map(blog => <article className="blog-card" key={blog.slug}><div className="blog-art" style={{ background: blog.color }}><FlaskConical /></div><div className="blog-body"><span>{blog.category} · {blog.date}</span><h3>{blog.title}</h3><p>{blog.description}</p><Link to={`/blog/${blog.slug}`}>Read article <ArrowRight size={15} /></Link></div></article>)}</div></div></section>
    </>
  )
}

function BlogDetails() {
  const { slug } = useParams()
  const blog = blogs.find(b => b.slug === slug) || blogs[0]
  return (
    <>
      <PageHero eyebrow={blog.category} title={blog.title} text={blog.date} />
      <article className="section article"><div className="container article-body"><p className="lead">{blog.description}</p><p>Healthcare organizations are navigating unprecedented growth in data volume, complexity, and regulatory expectations. Zynovara helps teams convert those challenges into a clear operational advantage.</p><h2>From information to action</h2><p>Effective healthcare intelligence requires more than a dashboard. It depends on trusted sources, transparent methods, and workflows that connect insight to accountable decisions.</p><h2>The Zynovara approach</h2><p>Our approach combines domain expertise, responsible AI, and configurable analytics. The goal is simple: give safety professionals evidence they can understand, challenge, and act on.</p></div></article>
    </>
  )
}

function About() {
  return (
    <>
      <PageHero eyebrow="About Zynovara" title="Intelligence for a safer healthcare future." text="We unite healthcare expertise, advanced analytics, and responsible AI." />
      <section className="section"><div className="container about-grid"><div><SectionTitle eyebrow="Who we are" title="Built for complex healthcare decisions." text="Zynovara develops technology for pharmaceutical, medical device, biotechnology, and healthcare organizations." /></div><div className="values-grid">{['Innovation', 'Trust', 'Scientific rigor', 'Customer focus'].map(v => <article key={v}><ShieldCheck /><h3>{v}</h3></article>)}</div></div></section>
      <section className="section section-tint"><div className="container expertise-row">{[['Our Mission', 'Transform healthcare safety through intelligent, evidence-based technology.'], ['Our Vision', 'A connected future where every safety decision is informed and timely.'], ['Our Expertise', 'AI, NLP, data analytics, pharmacovigilance, and regulatory intelligence.']].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    </>
  )
}

function Contact() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', company: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`${API_URL}/api/enquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error('Unable to submit')
      setStatus('sent')
      setForm({ fullName: '', email: '', phone: '', company: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let’s build safer healthcare together." text="Tell us about your challenge and our team will connect with you." />
      <section className="section"><div className="container contact-grid">
        <div className="contact-details"><SectionTitle eyebrow="Get in touch" title="Start a conversation" text="We welcome enquiries from healthcare organizations, pharmaceutical companies, and technology partners." /><p><strong>Email</strong><br />hello@zynovara.com</p><p><strong>Phone</strong><br />+1 800 555 0142</p></div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row"><label>Full Name<input required value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} /></label><label>Email Address<input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></label></div>
          <div className="form-row"><label>Phone Number<input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></label><label>Company Name<input value={form.company} onChange={e => setForm({...form, company: e.target.value})} /></label></div>
          <label>Subject<input required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} /></label><label>Message<textarea required rows="5" value={form.message} onChange={e => setForm({...form, message: e.target.value})} /></label>
          <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Submit Enquiry'} <ArrowRight size={17} /></button>
          {status === 'sent' && <p className="form-success">Thank you. Your enquiry has been received.</p>}
          {status === 'error' && <p className="form-error">The enquiry could not be sent. Please try again.</p>}
        </form>
      </div></section>
    </>
  )
}

function Legal({ kind }) {
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'
  return <><PageHero eyebrow="Legal" title={title} text="ZYNOVARA website terms and information practices." /><section className="section"><div className="container article-body"><p>This placeholder page should be replaced with the approved legal text for Zynovara before production launch.</p></div></section></>
}

function Admin() {
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [user, setUser] = useState(null)
  const [enquiries, setEnquiries] = useState([])
  const [error, setError] = useState('')

  async function login(e) {
    e.preventDefault()
    setError('')
    const res = await fetch(`${API_URL}/api/admin/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
    if (!res.ok) {
      setError('Invalid email or password.')
      return
    }
    setUser(await res.json())
  }

  useEffect(() => {
    if (!user) return
    fetch(`${API_URL}/api/enquiries`, { credentials: 'include' })
      .then(res => res.ok ? res.json() : [])
      .then(setEnquiries)
  }, [user])

  async function logout() {
    await fetch(`${API_URL}/api/admin/logout`, { method: 'POST', credentials: 'include' })
    setUser(null)
  }

  if (!user) return (
    <section className="admin-shell">
      <form className="admin-login" onSubmit={login}>
        <Logo />
        <h1>Admin login</h1>
        <label>Email Address<input type="email" required value={credentials.email} onChange={e => setCredentials({...credentials, email: e.target.value})} /></label>
        <label>Password<input type="password" required value={credentials.password} onChange={e => setCredentials({...credentials, password: e.target.value})} /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="button" type="submit">Sign in</button>
        <small>Demo: admin@zynovara.com / admin123</small>
      </form>
    </section>
  )

  return (
    <section className="admin-shell">
      <div className="admin-layout">
        <aside className="admin-sidebar"><Logo /><nav><span>Dashboard</span><span>Products</span><span>Blogs</span><span>Enquiries</span><span>Settings</span></nav><button onClick={logout}>Log out</button></aside>
        <main className="admin-main">
          <div className="admin-heading"><div><span>Administration</span><h1>Welcome back</h1></div><strong>{user.name}</strong></div>
          <div className="admin-stats">
            <article><span>Products</span><strong>{products.length}</strong></article>
            <article><span>Blogs</span><strong>{blogs.length}</strong></article>
            <article><span>Enquiries</span><strong>{enquiries.length}</strong></article>
            <article><span>Solutions</span><strong>{solutions.length}</strong></article>
          </div>
          <section className="admin-table"><h2>Recent enquiries</h2>{enquiries.length === 0 ? <p>No enquiries submitted yet.</p> : <table><thead><tr><th>Name</th><th>Company</th><th>Subject</th><th>Status</th></tr></thead><tbody>{enquiries.map(item => <tr key={item.id}><td>{item.fullName}</td><td>{item.company || '-'}</td><td>{item.subject}</td><td>{item.status}</td></tr>)}</tbody></table>}</section>
        </main>
      </div>
    </section>
  )
}

function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
