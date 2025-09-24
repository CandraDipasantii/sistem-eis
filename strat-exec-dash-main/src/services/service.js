import { jwtStorage } from "./jwtStorage"  // sesuaikan path
const baseUrl = "http://localhost:5000"   // ganti sesuai Flask kamu

// Get trend data
export const getTrendData = async () => {
  try {
    const token = await jwtStorage.retrieveToken()
    const response = await fetch(`${baseUrl}/employees/read`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (!response.ok) throw new Error("Failed to fetch trend data")
    return await response.json()
  } catch (error) {
    throw error
  }
}

// Get correlation data
export const getCorrelationData = async () => {
  try {
    const token = await jwtStorage.retrieveToken()
    const response = await fetch(`${baseUrl}/correlation/read`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (!response.ok) throw new Error("Failed to fetch correlation data")
    return await response.json()
  } catch (error) {
    throw error
  }
}

// Get anomaly data
export const getAnomalyData = async () => {
  try {
    const token = await jwtStorage.retrieveToken()
    const response = await fetch(`${baseUrl}/anomalies/read`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (!response.ok) throw new Error("Failed to fetch anomaly data")
    return await response.json()
  } catch (error) {
    throw error
  }
}

// Get prediction data
export const getPredictionData = async () => {
  try {
    const token = await jwtStorage.retrieveToken()
    const response = await fetch(`${baseUrl}/prediction/read`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (!response.ok) throw new Error("Failed to fetch prediction data")
    return await response.json()
  } catch (error) {
    throw error
  }
}

// Get insights
export const getInsights = async () => {
  try {
    const token = await jwtStorage.retrieveToken()
    const response = await fetch(`${baseUrl}/insights/read`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    if (!response.ok) throw new Error("Failed to fetch insights")
    return await response.json()
  } catch (error) {
    throw error
  }
}
