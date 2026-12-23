import Icon from '../Icon/Icon.jsx'
import styles from './Footer.module.css'

const NAVIGATION = {
  family: {
    label: 'ניווט ראשי',
    unreadLabel: 'הודעה חדשה',
    items: [
      { id: 'home', icon: 'home', label: 'בית' },
      { id: 'messages', icon: 'chat_bubble', label: 'הודעות' },
      { id: 'manage', icon: 'tune', label: 'ניהול' },
      { id: 'profile', icon: 'person', label: 'פרופיל' },
    ],
  },
  caregiver: {
    label: 'Caregiver navigation',
    unreadLabel: 'unread message',
    items: [
      { id: 'report', icon: 'mic', label: 'Report' },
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
 * onNavigate:        called with the id of the tapped tab
 */
function Footer({ audience = 'family', activeItem, hasUnreadMessages = false, onNavigate }) {
  const { label, unreadLabel, items } = NAVIGATION[audience]

  return (
    <footer className={`${styles.footer} ${styles[audience]}`}>
      <nav className={styles.nav} aria-label={label}>
        {items.map((item) => {
          const isActive = item.id === activeItem
          const isUnread = item.id === 'messages' && hasUnreadMessages
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.item} ${isActive ? styles.active : ''}`}
              aria-current={isActive ? 'page' : undefined}
              aria-label={isUnread ? `${item.label}, ${unreadLabel}` : undefined}
              onClick={() => onNavigate?.(item.id)}
            >
              <span className={styles.iconWrap}>
                <Icon name={item.icon} filled={isActive} />
                {isUnread && <span className={styles.dot} />}
              </span>
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </footer>
  )
}

export default Footer
