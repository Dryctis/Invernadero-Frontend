import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  CartesianGrid,
} from "recharts"
import { SENSOR_CONFIG } from "../utils/sensorConfig"

const formatTimestamp = (timestamp) => {
  if (!timestamp) return ""
  return new Date(timestamp).toLocaleTimeString("es-GT", { hour: "2-digit", minute: "2-digit" })
}

const CustomTooltip = ({ active, payload, label, config }) => {
  if (!active || !payload || !payload.length) return null

  const value = parseFloat(payload[0].value)
  const displayValue = config.key === "luz"
    ? value.toLocaleString("es-GT", { maximumFractionDigits: 0 })
    : value.toFixed(1)

  return (
    <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-lg">
      <p className="text-gray-400 text-xs mb-1">{formatTimestamp(label)}</p>
      <p className="font-bold text-sm" style={{ color: config.color }}>
        {displayValue} {config.unit}
      </p>
    </div>
  )
}

const SensorChart = ({ sensorKey, data, stats }) => {
  const config = SENSOR_CONFIG[sensorKey]

  const chartData = data.map((reading) => ({
    timestamp: reading.timestamp_servidor,
    value: parseFloat(reading[sensorKey]),
  }))

  return (
    <div className="flex flex-col gap-4">
      {stats && (
        <div className="flex items-center gap-8 text-xs">
          <div>
            <span className="text-gray-400 uppercase tracking-wide">Actual </span>
            <span className="font-bold" style={{ color: config.color }}>
              {stats.current} {config.unit}
            </span>
          </div>
          <div>
            <span className="text-gray-400 uppercase tracking-wide">Promedio </span>
            <span className="font-semibold text-gray-700">{stats.avg} {config.unit}</span>
          </div>
          <div>
            <span className="text-gray-400 uppercase tracking-wide">Mínimo </span>
            <span className="font-semibold text-gray-700">{stats.min} {config.unit}</span>
          </div>
          <div>
            <span className="text-gray-400 uppercase tracking-wide">Máximo </span>
            <span className="font-semibold text-gray-700">{stats.max} {config.unit}</span>
          </div>
          <div className="ml-auto">
            <span className="text-gray-400 uppercase tracking-wide">Umbrales </span>
            <span className="font-semibold text-gray-700">
              {config.thresholds.low} – {config.thresholds.high} {config.unit}
            </span>
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="#f3f4f6" strokeWidth={1} />
          <XAxis
            dataKey="timestamp"
            tickFormatter={formatTimestamp}
            tick={{ fontSize: 10, fill: "#9ca3af" }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#9ca3af" }}
            tickLine={false}
            axisLine={false}
            domain={["auto", "auto"]}
          />
          <Tooltip content={<CustomTooltip config={config} />} />
          <ReferenceLine
            y={config.thresholds.low}
            stroke={config.color}
            strokeDasharray="4 4"
            strokeOpacity={0.5}
            label={{ value: "Umbral mínimo / máximo", position: "insideBottomLeft", fontSize: 10, fill: config.color }}
          />
          <ReferenceLine
            y={config.thresholds.high}
            stroke={config.color}
            strokeDasharray="4 4"
            strokeOpacity={0.5}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: config.color }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SensorChart