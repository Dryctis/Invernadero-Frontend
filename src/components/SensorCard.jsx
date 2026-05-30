import { SENSOR_CONFIG, getSensorStatus, getProgressPercent, getStatusPhrase } from "../utils/sensorConfig"
import StatusBadge from "./StatusBadge"
import Card from "./Card"

const SensorCard = ({ sensorKey, value, isLoading }) => {
  const config = SENSOR_CONFIG[sensorKey]
  const status = getSensorStatus(sensorKey, value)
  const progress = getProgressPercent(sensorKey, value)
  const numericValue = value !== null && value !== undefined ? parseFloat(value) : null

  if (!config) return null

  const displayValue = () => {
    if (isLoading || numericValue === null) return "--"
    return sensorKey === "luz"
      ? numericValue.toLocaleString("es-GT", { maximumFractionDigits: 0 })
      : numericValue.toFixed(1)
  }

  return (
    <Card style={{ borderTop: `3px solid ${config.color}` }}>
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: config.color, letterSpacing: "0.1em" }}
          >
            {config.label}
          </span>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${config.color}15` }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: config.color, opacity: 0.8 }}
            />
          </div>
        </div>

        <div className="flex items-end gap-2 leading-none">
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "3rem",
              color: isLoading ? "#d1cdc7" : config.color,
              letterSpacing: "-1px",
              lineHeight: 1,
            }}
          >
            {displayValue()}
          </span>
          <span
            className="text-base font-semibold mb-1"
            style={{ color: isLoading ? "#d1cdc7" : `${config.color}99` }}
          >
            {config.unit}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: "4px", backgroundColor: `${config.color}18` }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: isLoading ? "0%" : `${progress}%`,
                backgroundColor: config.color,
                transition: "width 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>
          <div className="flex justify-between">
            <span className="text-xs" style={{ color: `${config.color}70` }}>
              {config.min}{config.unit}
            </span>
            <span className="text-xs" style={{ color: `${config.color}70` }}>
              {config.max.toLocaleString()}{config.unit}
            </span>
          </div>
        </div>

        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
        >
          <span className="text-sm font-medium" style={{ color: "#6b6b6b" }}>
            {isLoading ? "Cargando..." : getStatusPhrase(status)}
          </span>
          <StatusBadge status={isLoading ? "no-data" : status} />
        </div>
      </div>
    </Card>
  )
}

export default SensorCard