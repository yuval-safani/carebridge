import { Link, useLocation } from 'react-router'
import styles from './DemoSwitch.module.css'

// Demo only: switches between the family's and the caregiver's side of the app.
function DemoSwitch() {
  const { pathname } = useLocation()
  const isCaregiver = pathname.startsWith('/caregiver')

  return (
    <nav className={styles.bar} aria-label="Demo switch" dir="ltr">
      <Link className={styles.option} to="/dashboard" aria-current={!isCaregiver} lang="he">
        <span className={styles.pill} dir="rtl">
          מיכל (משפחה)
        </span>
      </Link>
      <Link className={styles.option} to="/caregiver" aria-current={isCaregiver} lang="en">
        <span className={styles.pill}>Maria (caregiver)</span>
      </Link>
    </nav>
  )
}

export default DemoSwitch
