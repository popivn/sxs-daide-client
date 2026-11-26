export const API_DOMAIN = import.meta.env.VITE_API_DOMAIN || 'http://localhost:3000'
export const API_PREFIX = import.meta.env.VITE_API_PREFIX || 'api'

// URL chuẩn ghép từ domain và api_prefix (ví dụ: http://localhost:3000/api)
export const API_BASE_URL = `${API_DOMAIN.replace(/\/+$/, '')}/${API_PREFIX.replace(/^\/+/, '')}`
