import { useState, useRef } from 'react'
import { formatFileSize } from '../../../utils/formatters'
import './StoryForm.css'

export function MediaUploader({ onAddImage, images }) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadError, setUploadError] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    setUploadError(null)

    const files = e.dataTransfer.files
    handleFiles(files)
  }

  const handleFileInput = (e) => {
    const files = e.target.files
    handleFiles(files)
  }

  const handleFiles = async (files) => {
    setUploadError(null)

    for (let file of files) {
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files are allowed')
        return
      }

      if (file.size > 10 * 1024 * 1024) {
        setUploadError('File size must be less than 10MB')
        return
      }

      try {
        await onAddImage(file)
      } catch (err) {
        setUploadError(err.message)
        return
      }
    }
  }

  return (
    <div className="media-uploader">
      <div
        className={`upload-area ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="upload-icon">📸</div>
        <h4>Drag photos here or click to browse</h4>
        <p>Support for JPEG, PNG, WebP (max 10MB each)</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInput}
        className="hidden-input"
      />

      {uploadError && <div className="error-message">{uploadError}</div>}

      {images.length > 0 && (
        <div className="images-preview">
          <h4>Uploaded Photos ({images.length})</h4>
          <div className="images-grid">
            {images.map((img, idx) => (
              <div key={img.id} className="image-preview-card">
                <img src={img.thumbnail} alt={`Photo ${idx + 1}`} />
                <div className="image-info">
                  <p className="image-size">{formatFileSize(img.compressedSize)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="upload-hint">You can add more photos or proceed to the next step</p>
        </div>
      )}
    </div>
  )
}
