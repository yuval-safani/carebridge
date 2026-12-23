import { Link } from 'react-router'
import Icon from '../Icon/Icon.jsx'
import styles from './Footer.module.css'

// Items without `to` have no page yet and do nothing.
const NAVIGATION = {
  family: {
    label: 'ניווט ראשי',
    unreadLabel: 'הודעה חדשה',
    items: [
      { id: 'home', icon: 'home', label: 'בית', to: '/dashboard' },
      { id: 'messages', icon: 'chat_bubble', label: 'הודעות', to: '/messages' },
      { id: 'manage', icon: 'tune', label: 'ניהול' },
      { id: 'profile', icon: 'person', label: 'פרופיל' },
    ],
  },
  caregiver: {
    label: 'Caregiver navigation',
    unreadLabel: 'unread message',
    items: [
      { id: 'report', icon: 'mic', label: 'Report', to: '/caregiver' },
      { id: 'messages', icon: 'chat_bubble', label: 'Messages' },
      { id: 'profile', icon: 'person', label: 'Profile' },
    ],
  },
}

/**
 * Bottom navigation bar. Direction comes from the page's `dir` attribute.
 * Place it last in a full-height flex column so it stays at the bottom.
 *
 * audience:          'family' | 'caregiver' - picks the tabs, language and text style
 * activeItem:        id of the current tab
 * hasUnreadMessages: shows the dot on the messages tab
 */
function Footer({ audience = 'family', activeItem, hasUnreadMessages = false }) {
  const { label, unreadLabel, items } = NAVIGATION[audience]

  return (
    <footer className={`${styles.footer} ${styles[audience]}`}>
      <nav className={styles.nav} aria-label={label}>
        {items.map((item) => {
          const isActive = item.id === activeItem
          const isUnread = item.id === 'messages' && hasUnreadMessages
          const itemProps = {
            className: `${styles.item} ${isActive ? styles.active : ''}`,
            'aria-current': isActive ? 'page' : undefined,
            'aria-label': isUnread ? `${item.label}, ${unreadLabel}` : undefined,
          }
          const content = (
            <>
              <span className={styles.iconWrap}>
                <Icon name={item.icon} filled={isActive} />
                {isUnread && <span className={styles.dot} />}
              </span>
              <span>{item.label}</span>
            </>
          )

          return item.to ? (
            <Link key={item.id} to={item.to} {...itemProps}>
              {content}
            </Link>
          ) : (
            <button key={item.id} type="button" {...itemProps}>
              {content}
            </button>
          )
        })}
      </nav>
    </footer>
  )
}

export default Footer
