import Icon from '../Icon/Icon.jsx'
import styles from './Navbar.module.css'

/**
 * Top bar of a screen. Direction comes from the page's `dir` attribute.
 *
 * audience: 'family' | 'caregiver' - picks the text styles
 * variant:  'page' (sits on the page background) | 'bar' (white, sticks to the top)
 * avatar:   { src, alt } - next to the title in 'bar', at the far end in 'page'
 * onBack:   shows the back arrow; also pass a translated `backLabel`
 * language: shows the language button; `onLanguageClick` handles taps
 */
function Navbar({
  title,
  subtitle,
  subtitleIcon,
  audience = 'family',
  variant = 'page',
  avatar,
  onBack,
  backLabel = 'חזרה',
  language,
  onLanguageClick,
}) {
  const avatarImage = avatar && (
    <img className={styles.avatar} src={avatar.src} alt={avatar.alt} />
  )

  return (
    <header className={`${styles.navbar} ${styles[variant]} ${styles[audience]}`}>
      {onBack && (
        <button type="button" className={styles.back} aria-label={backLabel} onClick={onBack}>
          <Icon name="arrow_back" className={styles.backIcon} />
        </button>
      )}
      {variant === 'bar' && avatarImage}

      <div className={styles.text}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && (
          <p className={styles.subtitle}>
            {subtitleIcon && (
              <Icon name={subtitleIcon} size="sm" className={styles.tealIcon} />
            )}
            <span>{subtitle}</span>
          </p>
        )}
      </div>

      {language && (
        <button
          type="button"
          className={styles.language}
          aria-label={`Select language: ${language}`}
          onClick={onLanguageClick}
        >
          <Icon name="translate" size="md" className={styles.tealIcon} />
          <span>{language}</span>
          <Icon name="expand_more" size="md" className={styles.mutedIcon} />
        </button>
      )}
      {variant === 'page' && avatarImage}
    </header>
  )
}

export default Navbar
