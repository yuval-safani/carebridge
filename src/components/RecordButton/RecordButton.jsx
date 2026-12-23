import Icon from '../Icon/Icon.jsx'
import styles from './RecordButton.module.css'

function RecordButton({ isRecording = false, onClick }) {
  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={`${styles.button} ${isRecording ? styles.recording : ''}`}
        aria-labelledby="record-button-label"
        onClick={onClick}
      >
        <Icon name={isRecording ? 'stop' : 'mic'} size="xl" />
      </button>
      <p id="record-button-label" className={styles.label}>
        {isRecording ? 'Recording. Tap to stop' : "Tap to record today's report"}
      </p>
    </div>
  )
}

export default RecordButton
