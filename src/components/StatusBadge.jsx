const STATUS_MAP = {
  optimal: { label: "ÓPTIMO", bg: "bg-green-100", text: "text-green-700", dot: "bg-green-500" },
  warning: { label: "ALERTA", bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-500" },
  critical: { label: "CRÍTICO", bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500" },
  "no-data": { label: "SIN DATOS", bg: "bg-gray-100", text: "text-gray-400", dot: "bg-gray-300" },
}

const StatusBadge = ({ status }) => {
  const config = STATUS_MAP[status] || STATUS_MAP["no-data"]

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${config.bg} ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}

export default StatusBadge