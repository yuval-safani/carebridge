import styles from './Icon.module.css'

// `name` is a Material Symbols name. Icons are decorative: label the control around them.
function Icon({ name, size = 'lg', filled = false, className = '' }) {
  const classes = [styles.icon, styles[size], filled && styles.filled, className]
  return (
    <span className={classes.filter(Boolean).join(' ')} aria-hidden="true">
      {name}
    </span>
  )
}

export default Icon
