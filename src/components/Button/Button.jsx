import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import styles from './Button.module.css'

// variant: 'primary' | 'secondary'. Renders a link to another page when `to` is given.
function Button({ variant = 'primary', icon, to, children, ...rest }) {
  const className = `${styles.button} ${styles[variant]}`
  const content = (
    <>
      {icon && <Icon name={icon} size="md" />}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <Link className={className} to={to} {...rest}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" className={className} {...rest}>
      {content}
    </button>
  )
}

export default Button
