import { useState, useEffect, useCallback } from 'react'
import 'prismjs/themes/prism-tomorrow.css'
import Editor from 'react-simple-code-editor'
import prism from 'prismjs'
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'
import axios from 'axios'
import './App.css'

const DEFAULT_CODE = `function sum(a, b) {
  return a + b
}

console.log(sum(1, 2))`

function Toast({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-dot" />
          {t.message}
        </div>
      ))}
    </div>
  )
}

function Skeleton() {
  return (
    <div className="skeleton-wrap">
      {[60, 85, 45, 75, 55, 90, 50, 70].map((w, i) => (
        <div key={i} className="skeleton-line" style={{ width: `${w}%`, animationDelay: `${i * 0.08}s` }} />
      ))}
    </div>
  )
}

function IronManIcon() {
  return (
    <svg className="logo-svg" width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Face plate */}
      <rect x="20" y="15" width="60" height="70" rx="12" fill="#b71c1c"/>
      {/* Forehead panel */}
      <rect x="28" y="15" width="44" height="22" rx="8" fill="#c62828"/>
      {/* Gold chin */}
      <rect x="28" y="68" width="44" height="17" rx="8" fill="#f9a825"/>
      {/* Left eye */}
      <polygon points="24,42 44,38 44,52 24,54" fill="#fff9c4" opacity="0.95"/>
      <polygon points="26,43 42,39 42,51 26,53" fill="#ffe57f"/>
      {/* Right eye */}
      <polygon points="76,42 56,38 56,52 76,54" fill="#fff9c4" opacity="0.95"/>
      <polygon points="74,43 58,39 58,51 74,53" fill="#ffe57f"/>
      {/* Nose bridge */}
      <rect x="46" y="52" width="8" height="10" rx="2" fill="#f9a825"/>
      {/* Center line */}
      <rect x="49" y="15" width="2" height="53" rx="1" fill="#7f0000" opacity="0.4"/>
      {/* Cheek panels */}
      <rect x="20" y="44" width="14" height="18" rx="4" fill="#c62828"/>
      <rect x="66" y="44" width="14" height="18" rx="4" fill="#c62828"/>
      {/* Arc reactor hint on chin */}
      <circle cx="50" cy="76" r="4" fill="#e3f2fd" opacity="0.9"/>
      <circle cx="50" cy="76" r="2.5" fill="#90caf9"/>
    </svg>
  )
}

export default function App() {
  const [code, setCode]       = useState(DEFAULT_CODE)
  const [review, setReview]   = useState('')
  const [loading, setLoading] = useState(false)
  const [toasts, setToasts]   = useState([])
  const [copied, setCopied]   = useState(false)
  const [activeTab, setActiveTab] = useState('editor')

  useEffect(() => { prism.highlightAll() }, [])

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(p => [...p, { id, message, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000)
  }, [])

  async function reviewCode() {
    if (!code.trim()) { addToast('Please write some code first.', 'error'); return }
    setLoading(true)
    setReview('')
    try {
      const res = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(res.data)
      setActiveTab('review')
      addToast('Review complete.', 'success')
    } catch (err) {
      const msg = err.response?.data || 'Server error. Is the backend running?'
      addToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  function copyCode() {
    navigator.clipboard.writeText(code)
    setCopied(true)
    addToast('Copied to clipboard.', 'success')
    setTimeout(() => setCopied(false), 2000)
  }

  function clearCode() {
    setCode('')
    setReview('')
    addToast('Editor cleared.', 'info')
  }

  const lineCount = code.split('\n').length

  return (
    <div className="app-wrapper">

      {/* ── Header ── */}
      <header className="header">
        <div className="header-left">
          <IronManIcon />
          <span className="header-divider">/</span>
          <div className="header-repo">
            <span className="repo-label">Abhik@1623</span>
            <span>/</span>
            <span>aastik</span>
          </div>
        </div>
        <div className="header-right">
          <button className="btn btn-sm" onClick={copyCode}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 010 1.5h-1.5a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 019.25 16h-7.5A1.75 1.75 0 010 14.25v-7.5z"/><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0114.25 11h-7.5A1.75 1.75 0 015 9.25v-7.5zm1.75-.25a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-7.5a.25.25 0 00-.25-.25h-7.5z"/>
            </svg>
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button className="btn btn-sm" onClick={clearCode}>Clear</button>
          <button className="btn btn-sm btn-green" onClick={reviewCode} disabled={loading}>
            {loading ? <><div className="spinner" /> Running…</> : '▶ Run Review'}
          </button>
        </div>
      </header>

      {/* ── Sub-nav ── */}
      <div className="subnav">
        <div className="subnav-tabs">
          <button className="subnav-tab active">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3.75 1.5a.25.25 0 00-.25.25v11.5c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25V6H9.75A1.75 1.75 0 018 4.25V1.5H3.75zm5.75.56v2.19c0 .138.112.25.25.25h2.19L9.5 2.06zM2 1.75C2 .784 2.784 0 3.75 0h5.086c.464 0 .909.184 1.237.513l3.414 3.414c.329.328.513.773.513 1.237v8.086A1.75 1.75 0 0112.25 15h-8.5A1.75 1.75 0 012 13.25V1.75z"/>
            </svg>
            index.js
          </button>
        </div>
        <div className="subnav-right">
          <span className="line-count">{lineCount} lines</span>
        </div>
      </div>

      {/* ── Mobile tabs ── */}
      <div className="mobile-tabs">
        <button className={`mobile-tab ${activeTab === 'editor' ? 'active' : ''}`} onClick={() => setActiveTab('editor')}>Editor</button>
        <button className={`mobile-tab ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')}>Review</button>
      </div>

      {/* ── Main ── */}
      <main className="main-content">

        {/* Editor pane */}
        <div className={`pane ${activeTab !== 'editor' ? 'hidden' : ''}`}>
          <div className="pane-header">
            <span className="pane-title">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3.75 1.5a.25.25 0 00-.25.25v11.5c0 .138.112.25.25.25h8.5a.25.25 0 00.25-.25V6H9.75A1.75 1.75 0 018 4.25V1.5H3.75zm5.75.56v2.19c0 .138.112.25.25.25h2.19L9.5 2.06zM2 1.75C2 .784 2.784 0 3.75 0h5.086c.464 0 .909.184 1.237.513l3.414 3.414c.329.328.513.773.513 1.237v8.086A1.75 1.75 0 0112.25 15h-8.5A1.75 1.75 0 012 13.25V1.75z"/>
              </svg>
              index.js
            </span>
            <div className="pane-actions">
              <button className="btn btn-sm" onClick={copyCode}>{copied ? '✓ Copied' : 'Copy raw'}</button>
            </div>
          </div>

          <div className="editor-wrap">
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={c => prism.highlight(c, prism.languages.javascript, 'javascript')}
              padding={16}
              style={{
                fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
                fontSize: 13,
                lineHeight: 1.6,
                minHeight: '100%',
                background: '#0d1117',
                color: '#e6edf3',
              }}
            />
          </div>

          <div className="pane-footer">
            <span className="pane-footer-hint">JavaScript • UTF-8</span>
            <button className="btn btn-green" onClick={reviewCode} disabled={loading}>
              {loading ? <><div className="spinner" /> Analyzing…</> : '▶ Run Review'}
            </button>
          </div>
        </div>

        {/* Review pane */}
        <div className={`pane ${activeTab !== 'review' ? 'hidden' : ''}`} style={{ position: 'relative' }}>
          <div className="pane-header">
            <span className="pane-title">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1 2.75A.75.75 0 011.75 2h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 2.75zm0 5A.75.75 0 011.75 7h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 7.75zm0 5a.75.75 0 01.75-.75H8a.75.75 0 010 1.5H1.75a.75.75 0 01-.75-.75z"/>
              </svg>
              AI Review
            </span>
            {review && (
              <div className="pane-actions">
                <button className="btn btn-sm" onClick={() => { navigator.clipboard.writeText(review); addToast('Copied!', 'success') }}>
                  Copy
                </button>
              </div>
            )}
          </div>

          <div className="review-wrap">
            {loading ? (
              <Skeleton />
            ) : review ? (
              <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">⚡</div>
                <h3>No review yet</h3>
                <p>Write or paste your code in the editor and click Run Review to get an AI-powered analysis.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <span>© {new Date().getFullYear()} Aastik — AI Code Resolver</span>
        <span>Developed by <a href="https://abhik.kshitizproducts.cloud" target="_blank" rel="noreferrer">Abhik@1623</a></span>
      </footer>

      <Toast toasts={toasts} />
    </div>
  )
}
