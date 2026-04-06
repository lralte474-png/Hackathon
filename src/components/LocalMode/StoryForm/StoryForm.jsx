import { useState } from 'react'
import { useStories } from '../../../hooks/useStories'
import { useMediaUpload } from '../../../hooks/useMediaUpload'
import { validateStoryForm } from '../../../utils/validators'
import { LocationSelector } from './LocationSelector'
import { MediaUploader } from './MediaUploader'
import { StoryEditor } from './StoryEditor'
import { STORY_CATEGORIES, LANGUAGES } from '../../../utils/mockData'
import './StoryForm.css'

export function StoryForm({ onClose }) {
  const { createStory } = useStories()
  const { images, addImage, updateImageCaption, removeImage, clearImages } = useMediaUpload()

  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    location: null,
    category: 'general',
    tags: [],
    language: 'en',
    status: 'draft',
  })

  const [validationErrors, setValidationErrors] = useState({})

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  const handleLocationSelect = (location) => {
    updateFormData('location', location)
  }

  const handleAddImage = async (file) => {
    try {
      await addImage(file)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleTagAdd = (tag) => {
    const trimmed = tag.trim()
    if (trimmed && !formData.tags.includes(trimmed) && formData.tags.length < 10) {
      updateFormData('tags', [...formData.tags, trimmed])
    }
  }

  const handleTagRemove = (tag) => {
    updateFormData('tags', formData.tags.filter(t => t !== tag))
  }

  const canProceedToNextStep = () => {
    switch (step) {
      case 1:
        return formData.location !== null
      case 2:
        return images.length > 0
      case 3:
        return formData.title.trim().length >= 5 && formData.content.trim().length >= 50
      case 4:
        return formData.category !== ''
      default:
        return true
    }
  }

  const handleSubmit = async () => {
    const validation = validateStoryForm({
      ...formData,
      images,
    })

    if (!validation.isValid) {
      setValidationErrors(validation.errors)
      setError('Please fix the errors before submitting')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      const newStory = createStory({
        ...formData,
        images,
      })

      if (newStory) {
        clearImages()
        onClose()
      } else {
        setError('Failed to create story. Please try again.')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="story-form-container">
      <div className="form-header">
        <h2>Create a New Story</h2>
        <p className="form-subtitle">Share your travel experience in {step === 1 ? '5' : '5'} steps</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }}></div>
        </div>
      </div>

      <div className="form-content">
        {error && <div className="error-banner">{error}</div>}

        {step === 1 && (
          <div className="form-step">
            <h3>Step 1: Choose a Location</h3>
            <p>Select the location where your story happened</p>
            <LocationSelector onLocationSelect={handleLocationSelect} selected={formData.location} />
            {validationErrors.location && (
              <span className="error-message">{validationErrors.location}</span>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="form-step">
            <h3>Step 2: Add Photos</h3>
            <p>Upload at least one photo to showcase your story</p>
            <MediaUploader onAddImage={handleAddImage} images={images} />
          </div>
        )}

        {step === 3 && (
          <div className="form-step">
            <h3>Step 3: Write Your Story</h3>
            <p>Share the story behind this place. What makes it special?</p>
            <StoryEditor
              title={formData.title}
              content={formData.content}
              onTitleChange={(v) => updateFormData('title', v)}
              onContentChange={(v) => updateFormData('content', v)}
              errors={validationErrors}
            />
          </div>
        )}

        {step === 4 && (
          <div className="form-step">
            <h3>Step 4: Add Details</h3>
            <p>Categorize and tag your story for better discovery</p>

            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => updateFormData('category', e.target.value)}
                className="form-select"
              >
                <option value="">Select a category</option>
                {STORY_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.emoji} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Language</label>
              <select
                value={formData.language}
                onChange={(e) => updateFormData('language', e.target.value)}
                className="form-select"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tags</label>
              <div className="tag-input">
                <input
                  type="text"
                  placeholder="Add a tag and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleTagAdd(e.target.value)
                      e.target.value = ''
                    }
                  }}
                  className="tag-input-field"
                />
              </div>
              <div className="tags-list">
                {formData.tags.map(tag => (
                  <span key={tag} className="tag-badge">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleTagRemove(tag)}
                      className="tag-remove"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
              <p className="tag-hint">Add up to 10 tags to help travelers find your story</p>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="form-step">
            <h3>Step 5: Review & Publish</h3>
            <p>Make sure everything looks good before publishing</p>

            <div className="preview">
              <div className="preview-section">
                <h4>Title</h4>
                <p className="preview-text">{formData.title}</p>
              </div>

              <div className="preview-section">
                <h4>Location</h4>
                <p className="preview-text">
                  📍 {formData.location?.address || 'Not selected'}
                </p>
              </div>

              <div className="preview-section">
                <h4>Story Preview</h4>
                <p className="preview-text">
                  {formData.content.substring(0, 150)}...
                </p>
              </div>

              <div className="preview-section">
                <h4>Photos</h4>
                <p className="preview-text">{images.length} photo(s) uploaded</p>
              </div>

              <div className="preview-section">
                <h4>Category & Tags</h4>
                <p className="preview-text">
                  {STORY_CATEGORIES.find(c => c.id === formData.category)?.name || 'General'}
                  {formData.tags.length > 0 && (
                    <> • {formData.tags.join(', ')}</>
                  )}
                </p>
              </div>

              <div className="publish-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.status === 'published'}
                    onChange={(e) =>
                      updateFormData('status', e.target.checked ? 'published' : 'draft')
                    }
                  />
                  Publish immediately
                </label>
                <p className="checkbox-hint">Uncheck to save as draft</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="form-actions">
        <button
          className="btn-secondary"
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        {step > 1 && (
          <button
            className="btn-secondary"
            onClick={() => setStep(step - 1)}
            disabled={isSubmitting}
          >
            Back
          </button>
        )}

        {step < 5 && (
          <button
            className="btn-primary"
            onClick={() => setStep(step + 1)}
            disabled={!canProceedToNextStep() || isSubmitting}
          >
            Next
          </button>
        )}

        {step === 5 && (
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Publishing...' : 'Publish Story'}
          </button>
        )}
      </div>
    </div>
  )
}
