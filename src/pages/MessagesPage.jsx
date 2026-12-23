import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import DateDivider from '../components/DateDivider/DateDivider.jsx'
import MessageBubble from '../components/MessageBubble/MessageBubble.jsx'
import MessageInput from '../components/MessageInput/MessageInput.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import { conversation } from '../data/messages.js'
import styles from './MessagesPage.module.css'

function MessagesPage() {
  const navigate = useNavigate()
  const { contact, dateLabel } = conversation
  const [messages, setMessages] = useState(conversation.messages)

  // Keep the newest message in view, above the input bar.
  useEffect(() => {
    window.scrollTo(0, document.documentElement.scrollHeight)
  }, [messages])

  // Local only: sent messages disappear when the page is left or reloaded.
  const handleSend = (text) => {
    const time = new Date().toLocaleTimeString('he-IL', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    setMessages((current) => [
      ...current,
      { id: current.length + 1, isOwn: true, text, time, status: 'sent' },
    ])
  }

  return (
    <div className={styles.page} lang="he" dir="rtl">
      <Navbar
        variant="bar"
        title={contact.name}
        subtitle={contact.note}
        subtitleIcon="translate"
        avatar={contact.avatar}
        onBack={() => navigate('/dashboard')}
        backLabel="חזרה ללוח הבקרה"
      />

      <main className={styles.thread} aria-label="שיחה עם מריה">
        <DateDivider label={dateLabel} />
        <ul className={styles.messages}>
          {messages.map(({ id, ...message }) => (
            <li key={id}>
              <MessageBubble {...message} />
            </li>
          ))}
        </ul>
      </main>

      <MessageInput
        label="כתבו הודעה בעברית"
        placeholder="כתבו הודעה בעברית..."
        sendLabel="שליחת הודעה"
        onSend={handleSend}
      />
    </div>
  )
}

export default MessagesPage
