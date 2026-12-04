import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import slug from 'slug'

export function NotificationPopup({ notification, onClose }) {
  if (!notification) return null

  const postId = notification.postId ?? notification.id
  const targetUrl =
    postId && notification.title
      ? `/posts/${postId}/${slug(notification.title)}`
      : null

  return (
    <div
      role='alert'
      style={{
        position: 'fixed',
        top: 16,
        right: 16,
        zIndex: 1000,
        background: '#ffffff',
        color: '#111111',
        border: '1px solid #888888',
        borderRadius: 8,
        padding: 12,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
      }}
    >
      {targetUrl ? (
        <Link to={targetUrl} onClick={onClose}>
          {notification.username || notification.author} added a new recipe:{' '}
          {notification.title}
        </Link>
      ) : (
        <span>
          {notification.username || notification.author}: {notification.message}
        </span>
      )}{' '}
      <button type='button' aria-label='Dismiss notification' onClick={onClose}>
        ×
      </button>
    </div>
  )
}

NotificationPopup.propTypes = {
  notification: PropTypes.shape({
    id: PropTypes.string,
    postId: PropTypes.string,
    username: PropTypes.string,
    author: PropTypes.string,
    title: PropTypes.string,
    message: PropTypes.string,
  }),
  onClose: PropTypes.func.isRequired,
}
