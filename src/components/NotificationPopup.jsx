import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import slug from 'slug'

export function NotificationPopup({ notification, onClose }) {
  if (!notification) return null

  const url = `/posts/${notification.postId}/${slug(notification.title)}`

  return (
    <div
      style={{
        position: 'fixed',
        top: 16,
        right: 16,
        background: '#ffffff',
        border: '1px solid #cccccc',
        padding: 12,
      }}
    >
      <Link to={url} onClick={onClose}>
        {notification.username} added a new recipe: {notification.title}
      </Link>
      <button type='button' onClick={onClose}>
        {' '}
        x{' '}
      </button>
    </div>
  )
}

NotificationPopup.propTypes = {
  notification: PropTypes.shape({
    postId: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
  }),
  onClose: PropTypes.func.isRequired,
}
