import { useState, useRef, useEffect } from "react"
import useChat from "../hooks/useChat"
import Card from "./Card"

const AiAssistant = ({ sensorContext }) => {
  const { messages, isTyping, error, sendMessage, clearChat, QUICK_QUESTIONS } = useChat(sensorContext)
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const handleSend = async (text) => {
    const messageText = text || inputValue.trim()
    if (!messageText) return
    setInputValue("")
    await sendMessage(messageText)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <Card className="flex flex-col" style={{ minHeight: "520px" }}>
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #16a34a, #15803d)" }}
          >
            <span
              className="text-white text-xs font-bold"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              IA
            </span>
          </div>
          <div>
            <h2 className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
              Asistente de Invernadero
            </h2>
            <p className="text-xs font-medium mt-0.5" style={{ color: "#a0a0a0" }}>
              llama-3.3-70b · Groq
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: "rgba(22,163,74,0.10)",
              color: "#15803d",
              border: "1px solid rgba(22,163,74,0.20)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "#22c55e" }}
            />
            en línea
          </span>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="text-xs font-medium transition-colors"
              style={{ color: "#a0a0a0" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#6b6b6b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#a0a0a0")}
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto flex flex-col gap-3 p-5"
        style={{ minHeight: "240px", maxHeight: "320px" }}
      >
        {messages.length === 0 && !isTyping && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: "rgba(22,163,74,0.08)",
                border: "1px solid rgba(22,163,74,0.15)",
              }}
            >
              <span
                className="text-green-700 text-sm font-bold"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                IA
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#1a1a1a" }}>
                Hola, ¿en qué te puedo ayudar con tu invernadero hoy?
              </p>
              <p className="text-xs mt-1" style={{ color: "#a0a0a0" }}>
                Selecciona una pregunta o escribe la tuya
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={
                msg.role === "user"
                  ? { backgroundColor: "rgba(22,163,74,0.12)", color: "#15803d" }
                  : { backgroundColor: "rgba(0,0,0,0.06)", color: "#6b6b6b" }
              }
            >
              {msg.role === "user" ? "Tú" : "IA"}
            </div>
            <div
              className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
              style={{
                maxWidth: "80%",
                ...(msg.role === "user"
                  ? {
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                      color: "#ffffff",
                      borderTopRightRadius: "4px",
                    }
                  : {
                      backgroundColor: "rgba(0,0,0,0.04)",
                      color: "#374151",
                      borderTopLeftRadius: "4px",
                      borderLeft: "2px solid #16a34a",
                    }),
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: "rgba(0,0,0,0.06)", color: "#6b6b6b" }}
            >
              IA
            </div>
            <div
              className="px-4 py-3 rounded-2xl flex gap-1 items-center"
              style={{ backgroundColor: "rgba(0,0,0,0.04)", borderTopLeftRadius: "4px" }}
            >
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="w-1.5 h-1.5 rounded-full animate-bounce"
                  style={{ backgroundColor: "#a0a0a0", animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        {error && (
          <div
            className="text-xs px-4 py-3 rounded-xl"
            style={{
              backgroundColor: "rgba(220,38,38,0.06)",
              color: "#dc2626",
              border: "1px solid rgba(220,38,38,0.15)",
            }}
          >
            Error al conectar con el asistente. Intenta de nuevo.
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length === 0 && (
        <div className="grid grid-cols-2 gap-2 px-5 pb-4">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q.id}
              onClick={() => handleSend(q.label)}
              className="text-left px-3 py-2.5 rounded-xl text-xs font-medium leading-snug transition-all"
              style={{
                backgroundColor: "rgba(0,0,0,0.03)",
                border: "1px solid rgba(0,0,0,0.08)",
                color: "#4b5563",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(22,163,74,0.08)"
                e.currentTarget.style.borderColor = "rgba(22,163,74,0.25)"
                e.currentTarget.style.color = "#15803d"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.03)"
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)"
                e.currentTarget.style.color = "#4b5563"
              }}
            >
              {q.label}
            </button>
          ))}
        </div>
      )}

      <div
        className="flex gap-2 p-4"
        style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe tu pregunta..."
          disabled={isTyping}
          className="flex-1 text-sm placeholder-gray-400 focus:outline-none transition-all disabled:opacity-50"
          style={{
            backgroundColor: "rgba(0,0,0,0.04)",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: "12px",
            padding: "10px 14px",
            color: "#1a1a1a",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(22,163,74,0.40)"
            e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.60)"
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)"
            e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.04)"
          }}
        />
        <button
          onClick={() => handleSend()}
          disabled={isTyping || !inputValue.trim()}
          className="text-white text-xs font-semibold px-4 rounded-xl transition-all disabled:opacity-40"
          style={{
            background: "linear-gradient(135deg, #16a34a, #15803d)",
            boxShadow: "0 2px 8px rgba(22,163,74,0.25)",
          }}
        >
          Enviar
        </button>
      </div>
    </Card>
  )
}

export default AiAssistant