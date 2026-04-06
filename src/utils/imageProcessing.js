// Image processing utilities

export function compressImage(file, maxWidth = 1200, maxHeight = 800, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        // Calculate new dimensions
        let width = img.width
        let height = img.height
        
        if (width > height) {
          if (width > maxWidth) {
            height = Math.floor(height * (maxWidth / width))
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width = Math.floor(width * (maxHeight / height))
            height = maxHeight
          }
        }
        
        // Create canvas and draw compressed image
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)
        
        // Convert to blob with quality
        canvas.toBlob(
          (blob) => {
            resolve({
              blob,
              dataUrl: canvas.toDataURL('image/jpeg', quality),
              width,
              height,
              originalSize: file.size,
              compressedSize: blob.size,
            })
          },
          'image/jpeg',
          quality
        )
      }
      
      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = e.target.result
    }
    
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

export function generateImageThumbnail(dataUrl, maxWidth = 200, maxHeight = 200) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      let width = img.width
      let height = img.height
      
      // Calculate aspect ratio preserving dimensions
      const ratio = Math.min(maxWidth / width, maxHeight / height)
      width = Math.floor(width * ratio)
      height = Math.floor(height * ratio)
      
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      
      resolve(canvas.toDataURL('image/jpeg', 0.6))
    }
    
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = dataUrl
  })
}

export function validateImageFile(file) {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  const errors = []
  
  if (!validTypes.includes(file.type)) {
    errors.push('Invalid file type. Only JPEG, PNG, WebP, and GIF are supported.')
  }
  
  if (file.size > maxSize) {
    errors.push('File is too large. Maximum size is 10MB.')
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  }
}

export async function processImageFile(file) {
  // Validate first
  const validation = validateImageFile(file)
  if (!validation.isValid) {
    throw new Error(validation.errors.join(', '))
  }
  
  // Compress
  const compressed = await compressImage(file)
  
  // Generate thumbnail
  const thumbnail = await generateImageThumbnail(compressed.dataUrl)
  
  return {
    ...compressed,
    thumbnail,
  }
}
