import { useState } from 'react'
import { useStories } from '../../../hooks/useStories'
import { formatDate } from '../../../utils/formatters'
import './StoryList.css'

export function StoryCard({ story, onSelect }) {
  const { updateStory, deleteStory } = useStories()
  const [showMenu, setShowMenu] = useState(false)

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this story?')) {
      deleteStory(story.id)
      setShowMenu(false)
    }
  }

  const handlePublish = () => {
    updateStory(story.id, { status: 'published' })
    setShowMenu(false)
  }

  const handleDraft = () => {
    updateStory(story.id, { status: 'draft' })
    setShowMenu(false)
  }

  return (
    <div className="story-card" onClick={() => onSelect?.(story)}>
      <div className="story-card-image">
        {story.images && story.images.length > 0 ? (
          <img src={story.images[0].url} alt={story.title} />
        ) : (
          <div className="no-image">📸</div>
        )}
        <span className={`status-badge status-${story.status}`}>
          {story.status.charAt(0).toUpperCase() + story.status.slice(1)}
        </span>
      </div>

      <div className="story-card-content">
        <h3 className="story-title">{story.title}</h3>
        <p className="story-location">📍 {story.location.address}</p>
        <p className="story-excerpt">
          {story.content.substring(0, 100)}...
        </p>

        <div className="story-stats">
          <span>👁️ {story.stats.views}</span>
          <span>❤️ {story.stats.likes}</span>
          <span>⏱️ {story.metadata.readTime}</span>
        </div>

        <div className="story-meta">
          <span className="publish-date">
            {formatDate(story.metadata.createdAt)}
          </span>
          <div className="story-menu" onClick={(e) => e.stopPropagation()}>
            <button
              className="menu-trigger"
              onClick={() => setShowMenu(!showMenu)}
              aria-label="Story menu"
            >
              ⋯
            </button>
            {showMenu && (
              <div className="story-menu-dropdown">
                <button onClick={handlePublish} className="menu-item">
                  Publish
                </button>
                <button onClick={handleDraft} className="menu-item">
                  Save as Draft
                </button>
                <button onClick={handleDelete} className="menu-item delete">
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
