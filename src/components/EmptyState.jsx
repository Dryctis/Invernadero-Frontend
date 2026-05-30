const CONFIG = {
  loading: {
    title: "Cargando datos del invernadero...",
    description: "Conectando con los sensores",
  },
  error: {
    title: "Error de conexión",
    description: "No se pudo conectar con la API",
  },
  "no-data": {
    title: "Sin lecturas aún",
    description: "El sistema aún no tiene datos registrados",
  },
}

const EmptyState = ({ type = "loading", message = null }) => {
  const config = CONFIG[type] || CONFIG["no-data"]

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-2">
      <p className="text-gray-700 font-semibold text-sm">{config.title}</p>
      <p className="text-gray-400 text-xs">{message || config.description}</p>
    </div>
  )
}

export default EmptyState