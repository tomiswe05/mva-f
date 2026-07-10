import { useState } from 'react'
import '../styles/Chat.css'

const RECENT_QUESTIONS = [
  { text: "Learner's Permit hold time" },
  { text: 'Stopping for a school bus' },
  { text: 'Right turn on red' },
  { text: 'Provisional passenger limits' },
  { text: 'Roundabout right-of-way' },
]

function MenuToggle({ onClick }) {
  return (
    <button type="button" className="menu-toggle" onClick={onClick} aria-label="Open menu">
      <svg width="22" height="22" viewBox="0 -960 960 960" fill="currentColor">
        <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm440-80h120v-560H640v560Zm-80 0v-560H200v560h360Zm80 0h120-120Z" />
      </svg>
    </button>
  )
}

function SidebarClose({ onClick }) {
  return (
    <button type="button" className="sidebar-close" onClick={onClick} aria-label="Close menu">
      <svg width="20" height="20" viewBox="0 -960 960 960" fill="currentColor">
        <path d="M280-240q-17 0-28.5-11.5T240-280v-400q0-17 11.5-28.5T280-720q17 0 28.5 11.5T320-680v400q0 17-11.5 28.5T280-240Zm272-240 156 156q11 11 11 28t-11 28q-11 11-28 11t-28-11L468-452q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l184-184q11-11 28-11t28 11q11 11 11 28t-11 28L552-480Z" />
      </svg>
    </button>
  )
}

function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-group">
          <div className="sidebar-logo">
            <span className="diamond" />
          </div>
          <div className="sidebar-brand-text">
            <div className="title">Ask MVA</div>
            <div className="subtitle">Driver's Manual Assistant</div>
          </div>
        </div>
        <SidebarClose onClick={onClose} />
      </div>

      <button className="new-question-btn">
        <svg
          className="compose-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
        <span>New question</span>
      </button>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Recent</div>
        <ul className="sidebar-list">
          {RECENT_QUESTIONS.map((item, i) => (
            <li key={item.text}>
              <button className={`sidebar-row${i === 0 ? ' active' : ''}`}>
                <span className="history-dot" />
                <span>{item.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

const EXAMPLE_THREAD = {
  title: "Learner's permit hold time",
  source: "Answering from the Maryland Driver's Manual · DL-002 (Dec 2025)",
  messages: [
    {
      role: 'user',
      text: 'How long do I have to hold a learner’s permit before my provisional license?',
    },
    {
      role: 'assistant',
      lead: (
        <>
          If you're under 18, you must hold your learner's instructional permit for at least{' '}
          <strong>9 months</strong> with no convictions during the most recent 90 days before you
          can apply for a provisional license.
        </>
      ),
      bullets: [
        'Complete a standardized driver education program (30 hrs classroom + 6 hrs behind-the-wheel).',
        <>
          Log <strong>60 hours</strong> of supervised driving — including 10 hours at night.
        </>,
        'Applicants 18 and older have a shorter practice period but still complete the requirements.',
      ],
      source: 'Source: § 2B — Learner’s Instructional Permit, p.9',
    },
  ],
}

function MessageAvatar({ role }) {
  if (role === 'user') {
    return <div className="avatar avatar-user">You</div>
  }
  return (
    <div className="avatar avatar-assistant">
      <span className="diamond" />
    </div>
  )
}

function Message({ message }) {
  return (
    <div className="message">
      <MessageAvatar role={message.role} />
      <div className="message-body">
        <div className="message-name">{message.role === 'user' ? 'You' : 'Ask MVA'}</div>
        {message.text && <p className="message-text">{message.text}</p>}
        {message.lead && <p className="message-text">{message.lead}</p>}
        {message.bullets && (
          <ul className="message-bullets">
            {message.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        )}
        {message.source && (
          <div className="source-tag">
            <svg width="14" height="14" viewBox="0 -960 960 960" fill="currentColor">
              <path d="M260-320q47 0 91.5 10.5T440-278v-394q-41-24-87-36t-93-12q-36 0-71.5 7T120-692v396q35-12 69.5-18t70.5-6Zm260 42q44-21 88.5-31.5T700-320q36 0 70.5 6t69.5 18v-396q-33-14-68.5-21t-71.5-7q-47 0-93 12t-87 36v394Zm-40 97q-14 0-26.5-3.5T430-194q-39-23-82-34.5T260-240q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740q51-30 106.5-45T700-800q52 0 102 12t96 36q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-45 0-88 11.5T530-194q-11 6-23.5 9.5T480-181Z" />
            </svg>
            <span>{message.source}</span>
          </div>
        )}
      </div>
    </div>
  )
}

function ChatInterface({ menuOpen, onMenuClick }) {
  return (
    <section className="chat-interface">
      <header className="chat-header">
        <div className="chat-header-left">
          {!menuOpen && <MenuToggle onClick={onMenuClick} />}
          <div>
            <h1 className="chat-header-title">{EXAMPLE_THREAD.title}</h1>
            <div className="chat-header-source">{EXAMPLE_THREAD.source}</div>
          </div>
        </div>
      </header>

      <div className="chat-messages">
        {EXAMPLE_THREAD.messages.map((message, i) => (
          <Message key={i} message={message} />
        ))}
      </div>

      <div className="chat-input-area">
        <div className="input-row">
          <input
            className="chat-input"
            type="text"
            placeholder="Ask about licensing, signs, parking, penalties..."
          />
          <button className="send-btn" aria-label="Send">
            <span className="arrow">&uarr;</span>
          </button>
        </div>
        <div className="input-caption">
          Ask MVA can make mistakes. Always verify requirements with the Maryland MVA before
          testing.
        </div>
      </div>
    </section>
  )
}

function Chat() {
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 1024)

  return (
    <div className="chat-page">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <div className="sidebar-backdrop open" onClick={() => setSidebarOpen(false)} />
      )}
      <ChatInterface menuOpen={sidebarOpen} onMenuClick={() => setSidebarOpen(true)} />
    </div>
  )
}

export default Chat
