import { useState } from "react"
import SensorChart from "./SensorChart"
import Card from "./Card"
import { SENSOR_CONFIG, SENSOR_KEYS } from "../utils/sensorConfig"

const calculateStats = (data, sensorKey) => {
  if (!data || data.length === 0) return null
  const values = data.map((r) => parseFloat(r[sensorKey])).filter((v) => !isNaN(v))
  if (values.length === 0) return null
  const isLuz = sensorKey === "luz"
  const fmt = (v) => isLuz
    ? v.toLocaleString("es-GT", { maximumFractionDigits: 0 })
    : v.toFixed(1)
  return {
    current: fmt(values[values.length - 1]),
    avg: fmt(values.reduce((a, b) => a + b, 0) / values.length),
    min: fmt(Math.min(...values)),
    max: fmt(Math.max(...values)),
  }
}

const ChartsPanel = ({ history }) => {
  const [activeTab, setActiveTab] = useState("temperatura")
  const stats = calculateStats(history, activeTab)
  const activeConfig = SENSOR_CONFIG[activeTab]

  return (
    <Card>
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#22c55e", boxShadow: "0 0 0 3px rgba(34,197,94,0.15)" }}
          />
          <h2 className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
            Historial de lecturas
          </h2>
        </div>

        <div className="flex gap-1.5 overflow-x-auto">
          {SENSOR_KEYS.map((key) => {
            const config = SENSOR_CONFIG[key]
            const isActive = activeTab === key
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
                style={
                  isActive
                    ? { backgroundColor: config.color, color: "#ffffff", boxShadow: `0 2px 8px ${config.color}40` }
                    : { backgroundColor: "rgba(0,0,0,0.05)", color: "#6b7280" }
                }
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: isActive ? "#ffffff" : config.color }}
                />
                {config.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-6 py-5">
        {history.length === 0 ? (
          <div className="flex flex-col gap-3" style={{ height: "220px" }}>
            <div className="flex gap-4 mb-2">
              {["Actual", "Promedio", "Mínimo", "Máximo", "Umbrales"].map((label) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <span
                    className="text-xs font-semibold uppercase tracking-wide"
                    style={{ color: "#c0c0c0" }}
                  >
                    {label}
                  </span>
                  <div
                    className="h-4 rounded-md"
                    style={{
                      width: "60px",
                      backgroundColor: "rgba(0,0,0,0.06)",
                    }}
                  />
                </div>
              ))}
            </div>
            <div
              className="flex-1 rounded-2xl flex flex-col items-center justify-center gap-2"
              style={{ backgroundColor: "rgba(0,0,0,0.02)", border: "1px dashed rgba(0,0,0,0.08)" }}
            >
              <p className="text-sm font-medium" style={{ color: "#b0b0b0" }}>
                Sin datos históricos aún
              </p>
              <p className="text-xs" style={{ color: "#c8c8c8" }}>
                Los datos aparecerán cuando el Arduino envíe lecturas
              </p>
            </div>
          </div>
        ) : (
          <>
            {stats && (
              <div
                className="grid grid-cols-5 gap-4 mb-5 p-4 rounded-2xl"
                style={{ backgroundColor: `${activeConfig.color}08` }}
              >
                {[
                  { label: "Actual", value: stats.current, highlight: true },
                  { label: "Promedio", value: stats.avg },
                  { label: "Mínimo", value: stats.min },
                  { label: "Máximo", value: stats.max },
                  { label: "Umbrales", value: `${activeConfig.thresholds.low} – ${activeConfig.thresholds.high}` },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#a0a0a0" }}>
                      {item.label}
                    </span>
                    <span className="text-sm font-bold" style={{ color: item.highlight ? activeConfig.color : "#1a1a1a" }}>
                      {item.value} {activeConfig.unit}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <SensorChart sensorKey={activeTab} data={history} />
          </>
        )}
      </div>
    </Card>
  )
}

export default ChartsPanel