import { formatDate } from '../../../utils/formatters'
import './StoryDetail.css'

export function StoryDetail({ story, onClose }) {
  if (!story) return null

  return (
    <div className="story-detail">
      <div className="story-detail-header">
        <h2>{story.title}</h2>
        <button
          className="btn-close"
          onClick={onClose}
          aria-label="Close"
        >
          ✖
        </button>
      </div>

      <div className="story-detail-meta">
        <span>📍 {story.location.address}</span>
        <span>🕒 {formatDate(story.metadata.createdAt)}</span>
        <span>👁️ {story.stats?.views ?? 0} views</span>
        <span>❤️ {story.stats?.likes ?? 0} likes</span>
      </div>

      <div className="story-detail-content">
        <p>{story.content}</p>
      </div>

      {story.images && story.images.length > 0 && (
        <div className="story-detail-gallery">
          {story.images.map((img, idx) => (
            <img key={idx} src={img.url} alt={`${story.title} ${idx + 1}`} />
          ))}
        </div>
      )}

      {story.video && (
        <div className="story-detail-video">
          <video controls src={story.video} />
        </div>
      )}

      <div className="story-detail-footer">
        <small>Story by {story.author?.name || 'Unknown'} · {story.metadata.readTime}</small>
      </div>
    </div>
  )
}
