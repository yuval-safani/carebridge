import { useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import styles from './MessageInput.module.css'

// Bottom message bar. `onSend` gets the trimmed text; empty messages are ignored.
function MessageInput({ label, placeholder, sendLabel, onSend }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = text.trim()
    if (!message) return
    onSend(message)
    setText('')
  }

  return (
    <footer className={styles.bar}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          className={styles.input}
          aria-label={label}
          placeholder={placeholder}
          autoComplete="off"
          // Follow the typed language; when empty, keep the page direction for the placeholder.
          dir={text ? 'auto' : undefined}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className={styles.send} aria-label={sendLabel}>
          <Icon name="send" className={styles.sendIcon} />
        </button>
      </form>
    </footer>
  )
}

export default MessageInput
