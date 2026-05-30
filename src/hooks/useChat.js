import { useState, useCallback } from "react"

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY
const MODEL = "llama-3.3-70b-versatile"

const QUICK_QUESTIONS = [
  { id: 1, label: "¿Debo regar hoy?" },
  { id: 2, label: "¿La temperatura está bien?" },
  { id: 3, label: "¿Cómo está la luz hoy?" },
  { id: 4, label: "¿Cómo está el invernadero?" },
  { id: 5, label: "¿Hay algo urgente hoy?" },
  { id: 6, label: "¿Cómo va la tendencia?" },
]

const buildSystemPrompt = (sensorContext) => {
  if (!sensorContext) return ""
  return `Eres un agrónomo experto en invernaderos automatizados.
Tienes acceso a los datos reales del invernadero en este momento:

- Temperatura: ${sensorContext.temperatura}°C
- Humedad ambiental: ${sensorContext.humedad_ambiental}%
- Humedad de suelo: ${sensorContext.humedad_suelo}%
- Intensidad lumínica: ${sensorContext.luz} lux
- Última lectura: ${sensorContext.timestamp_servidor}

Responde siempre en español, de forma directa y accionable.
Máximo 3 oraciones. Sin teoría innecesaria.
Si no hay problema, dilo en una línea.
Si hay urgencia, empieza con URGENTE:`
}

const useChat = (sensorContext) => {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(async (userText) => {
    const userMessage = { role: "user", content: userText }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setIsTyping(true)
    setError(null)

    try {
      const response = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: "system", content: buildSystemPrompt(sensorContext) },
            ...updatedMessages,
          ],
          max_tokens: 300,
          temperature: 0.7,
        }),
      })

      if (!response.ok) throw new Error(`Error ${response.status}`)

      const data = await response.json()
      const botMessage = {
        role: "assistant",
        content: data.choices[0].message.content,
      }
      setMessages((prev) => [...prev, botMessage])
    } catch (err) {
      setError(err.message)
    } finally {
      setIsTyping(false)
    }
  }, [messages, sensorContext])

  const clearChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, isTyping, error, sendMessage, clearChat, QUICK_QUESTIONS }
}

export default useChat