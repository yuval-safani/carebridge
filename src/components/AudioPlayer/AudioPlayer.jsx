import Icon from '../Icon/Icon.jsx'
import styles from './AudioPlayer.module.css'

const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/**
 * The player itself is always left-to-right, also on Hebrew screens.
 *
 * title, language:  optional heading row, e.g. the spoken language of the recording
 * transcriptLabel:  shows the transcript button; `onShowTranscript` handles taps
 * children:         action buttons shown under the player
 */
function AudioPlayer({
  currentSeconds,
  durationSeconds,
  onPlay,
  playLabel = 'Play recorded report',
  progressLabel = 'Playback progress',
  title,
  language,
  transcriptLabel,
  onShowTranscript,
  children,
}) {
  const current = formatTime(currentSeconds)
  const duration = formatTime(durationSeconds)

  return (
    <article className={styles.card}>
      {title && (
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {language && <span className={styles.language}>{language}</span>}
        </header>
      )}
      <div className={styles.player} dir="ltr">
        <button
          type="button"
          className={styles.play}
          aria-label={playLabel}
          onClick={onPlay}
        >
          <Icon name="play_arrow" />
        </button>
        <div className={styles.timeline}>
          <div
            className={styles.track}
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={durationSeconds}
            aria-valuenow={currentSeconds}
            aria-valuetext={`${current} / ${duration}`}
          >
            <div
              className={styles.progress}
              style={{ width: `${(currentSeconds / durationSeconds) * 100}%` }}
            />
          </div>
          <div className={styles.times}>
            <span>{current}</span>
            <span>{duration}</span>
          </div>
        </div>
      </div>
      {transcriptLabel && (
        <div className={styles.transcript}>
          <button type="button" className={styles.transcriptButton} onClick={onShowTranscript}>
            <Icon name="subtitles" size="md" />
            <span className={styles.transcriptLabel}>{transcriptLabel}</span>
          </button>
        </div>
      )}
      {children && <div className={styles.actions}>{children}</div>}
    </article>
  )
}

export default AudioPlayer
