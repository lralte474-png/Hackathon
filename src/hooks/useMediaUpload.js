// Hook for managing media uploads
import { useState, useCallback } from 'react'
import { processImageFile } from '../utils/imageProcessing'

export function useMediaUpload() {
  const [images, setImages] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState(null)

  const addImage = useCallback(async (file) => {
    setIsUploading(true)
    setError(null)
    
    try {
      const processed = await processImageFile(file)
      
      const newImage = {
        id: 'img_' + Date.now() + Math.random(),
        url: processed.dataUrl,
        thumbnail: processed.thumbnail,
        caption: '',
        order: images.length + 1,
        originalSize: processed.originalSize,
        compressedSize: processed.compressedSize,
      }
      
      setImages(prev => [...prev, newImage])
      return newImage
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsUploading(false)
    }
  }, [images.length])

  const updateImageCaption = useCallback((imageId, caption) => {
    setImages(prev =>
      prev.map(img =>
        img.id === imageId ? { ...img, caption } : img
      )
    )
  }, [])

  const removeImage = useCallback((imageId) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== imageId)
      // Reorder remaining images
      return updated.map((img, idx) => ({ ...img, order: idx + 1 }))
    })
  }, [])

  const reorderImages = useCallback((imageId, newOrder) => {
    setImages(prev => {
      const img = prev.find(i => i.id === imageId)
      if (!img) return prev
      
      const filtered = prev.filter(i => i.id !== imageId)
      filtered.splice(newOrder - 1, 0, img)
      
      return filtered.map((i, idx) => ({ ...i, order: idx + 1 }))
    })
  }, [])

  const clearImages = useCallback(() => {
    setImages([])
  }, [])

  return {
    images,
    isUploading,
    error,
    addImage,
    updateImageCaption,
    removeImage,
    reorderImages,
    clearImages,
  }
}
