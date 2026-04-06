// Form validation utilities

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validatePassword(password) {
  return password && password.length >= 6
}

export function validateName(name) {
  return name && name.trim().length >= 2
}

export function validateStoryForm(story) {
  const errors = {}

  if (!story.title || story.title.trim().length === 0) {
    errors.title = 'Title is required'
  } else if (story.title.trim().length < 5) {
    errors.title = 'Title must be at least 5 characters'
  } else if (story.title.trim().length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }

  if (!story.content || story.content.trim().length === 0) {
    errors.content = 'Story content is required'
  } else if (story.content.trim().length < 50) {
    errors.content = 'Story must be at least 50 characters'
  }

  if (!story.location || !story.location.lat || !story.location.lng) {
    errors.location = 'Location is required'
  }

  if (!story.category) {
    errors.category = 'Category is required'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateLocation(location) {
  if (!location.lat || !location.lng) {
    return false
  }
  
  // Check if lat/lng are valid numbers
  const lat = parseFloat(location.lat)
  const lng = parseFloat(location.lng)
  
  if (isNaN(lat) || isNaN(lng)) {
    return false
  }
  
  // Check if they're within valid ranges
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return false
  }
  
  return true
}

export function validateTags(tags) {
  if (!Array.isArray(tags)) {
    return false
  }
  
  if (tags.length > 10) {
    return false
  }
  
  return tags.every(tag => typeof tag === 'string' && tag.trim().length > 0 && tag.trim().length <= 30)
}
