export const SENSOR_CONFIG = {
  temperatura: {
    key: "temperatura",
    label: "Temperatura",
    unit: "°C",
    min: -50,
    max: 100,
    thresholds: { low: 22, high: 28 },
    color: "#f97316",
    colorLight: "#fff7ed",
    colorBorder: "#fed7aa",
  },
  humedad_ambiental: {
    key: "humedad_ambiental",
    label: "Humedad Ambiente",
    unit: "%",
    min: 0,
    max: 100,
    thresholds: { low: 55, high: 75 },
    color: "#0284c7",
    colorLight: "#f0f9ff",
    colorBorder: "#bae6fd",
  },
  humedad_suelo: {
    key: "humedad_suelo",
    label: "Humedad de Suelo",
    unit: "%",
    min: 0,
    max: 100,
    thresholds: { low: 40, high: 65 },
    color: "#16a34a",
    colorLight: "#f0fdf4",
    colorBorder: "#bbf7d0",
  },
  luz: {
    key: "luz",
    label: "Intensidad Lumínica",
    unit: "lx",
    min: 0,
    max: 100000,
    thresholds: { low: 12000, high: 35000 },
    color: "#d97706",
    colorLight: "#fffbeb",
    colorBorder: "#fde68a",
  },
}

export const SENSOR_KEYS = [
  "temperatura",
  "humedad_ambiental",
  "humedad_suelo",
  "luz",
]

export const getSensorStatus = (sensorKey, value) => {
  if (value === null || value === undefined) return "no-data"
  const config = SENSOR_CONFIG[sensorKey]
  if (!config) return "no-data"
  const numericValue = parseFloat(value)
  if (isNaN(numericValue)) return "no-data"
  if (numericValue < config.min || numericValue > config.max) return "critical"
  if (numericValue < config.thresholds.low || numericValue > config.thresholds.high) return "warning"
  return "optimal"
}

export const getProgressPercent = (sensorKey, value) => {
  const config = SENSOR_CONFIG[sensorKey]
  if (!config || value === null || value === undefined) return 0
  const numericValue = parseFloat(value)
  if (isNaN(numericValue)) return 0
  const percent = ((numericValue - config.min) / (config.max - config.min)) * 100
  return Math.min(100, Math.max(0, percent))
}

export const getStatusPhrase = (status) => {
  const phrases = {
    optimal: "Todo está bien",
    warning: "Necesita atención",
    critical: "Intervenir ahora",
    "no-data": "Sin datos",
  }
  return phrases[status] || "Sin datos"
}