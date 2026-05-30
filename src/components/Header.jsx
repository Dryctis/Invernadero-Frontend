import { useState, useEffect } from "react"

const Header = ({ isConnected, lastUpdated }) => {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) =>
    date.toLocaleTimeString("es-GT", { hour: "2-digit", minute: "2-digit", second: "2-digit" })

  const formatDate = (date) => {
    const formatted = date.toLocaleDateString("es-GT", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    return formatted.charAt(0).toUpperCase() + formatted.slice(1).toLowerCase()
  }

  const formatLastUpdated = (timestamp) => {
    if (!timestamp) return "Sin lecturas aún"
    const diff = Math.floor((new Date() - new Date(timestamp)) / 60000)
    if (diff < 1) return "Última lectura hace menos de 1 min"
    if (diff === 1) return "Última lectura hace 1 min"
    return `Última lectura hace ${diff} min`
  }

  return (
    <div className="px-8 pt-6 pb-2">
      <div
        className="px-8 py-4 flex items-center justify-between"
        style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: "1px solid rgba(255,255,255,0.90)",
          borderRadius: "16px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,1)",
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #16a34a, #15803d)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-8 2z"/>
            </svg>
          </div>
          <div>
            <h1
              className="text-gray-900 text-base leading-tight"
              style={{ fontWeight: 700, letterSpacing: "-0.3px" }}
            >
              GreenCore Monitor
            </h1>
            <p className="text-gray-400 text-xs font-medium mt-0.5">
              Arduino UNO R4 WiFi · Nodo 01
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-0.5">
          <span
            className="text-gray-900 text-2xl leading-none"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              letterSpacing: "2px",
            }}
          >
            {formatTime(currentTime)}
          </span>
          <span className="text-gray-400 text-xs font-medium">
            {formatDate(currentTime)}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className="text-gray-400 text-xs font-medium">
            {formatLastUpdated(lastUpdated)}
          </span>
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
            style={
              isConnected
                ? { backgroundColor: "rgba(22,163,74,0.10)", color: "#15803d", border: "1px solid rgba(22,163,74,0.20)" }
                : { backgroundColor: "rgba(220,38,38,0.08)", color: "#dc2626", border: "1px solid rgba(220,38,38,0.18)" }
            }
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: isConnected ? "#22c55e" : "#ef4444",
                boxShadow: isConnected ? "0 0 0 2px rgba(22,163,74,0.20)" : "0 0 0 2px rgba(220,38,38,0.15)",
              }}
            />
            {isConnected ? "Conectado" : "Sin conexión"}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Header