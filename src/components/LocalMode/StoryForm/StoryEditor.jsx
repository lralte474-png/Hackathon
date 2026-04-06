import './StoryForm.css'

export function StoryEditor({ title, content, onTitleChange, onContentChange, errors }) {
  return (
    <div className="story-editor">
      <div className="editor-group">
        <label htmlFor="story-title">Story Title</label>
        <input
          id="story-title"
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Give your story a compelling title..."
          className={`editor-input title-input ${errors.title ? 'error' : ''}`}
          maxLength={200}
        />
        <div className="char-count">
          {title.length}/200 characters
        </div>
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="editor-group">
        <label htmlFor="story-content">Your Story</label>
        <div className="editor-toolbar">
          <button
            type="button"
            className="toolbar-btn"
            title="Bold"
            onClick={() => wrapSelection('**', '**')}
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className="toolbar-btn"
            title="Italic"
            onClick={() => wrapSelection('_', '_')}
          >
            <em>I</em>
          </button>
          <button
            type="button"
            className="toolbar-btn"
            title="List"
            onClick={() => onContentChange(content + '\n• ')}
          >
            ≡
          </button>
          <div className="toolbar-separator"></div>
          <span className="word-count">{content.split(/\s+/).filter(w => w).length} words</span>
        </div>
        <textarea
          id="story-content"
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="Tell the story of this place. What makes it special? What did you discover?"
          className={`editor-textarea ${errors.content ? 'error' : ''}`}
          minLength={50}
        ></textarea>
        <div className="char-count">
          {content.length} characters • {Math.ceil(content.length / 5)} word average
        </div>
        {errors.content && <span className="error-message">{errors.content}</span>}
      </div>

      <div className="editor-tips">
        <h4>✨ Writing Tips</h4>
        <ul>
          <li>Start with a hook - Why should travelers visit this place?</li>
          <li>Share personal experiences and emotions</li>
          <li>Describe what makes it unique and culturally significant</li>
          <li>Include practical tips for visitors</li>
          <li>Be authentic and genuine</li>
        </ul>
      </div>
    </div>
  )
}

function wrapSelection(before, after) {
  const textarea = document.getElementById('story-content')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const text = textarea.value

  if (start === end) return

  const selected = text.substring(start, end)
  const newText =
    text.substring(0, start) + before + selected + after + text.substring(end)

  textarea.value = newText
  textarea.selectionStart = start + before.length
  textarea.selectionEnd = end + before.length

  // Trigger change event
  const event = new Event('change', { bubbles: true })
  textarea.dispatchEvent(event)
}
