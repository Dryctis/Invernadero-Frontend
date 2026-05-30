import useReadings from "./hooks/useReadings"
import Header from "./components/Header"
import SensorCard from "./components/SensorCard"
import ChartsPanel from "./components/ChartsPanel"
import AiAssistant from "./components/AiAssistant"
import Card from "./components/Card"
import { SENSOR_KEYS } from "./utils/sensorConfig"

const CARD_ANIMATION_CLASSES = [
  "animate-card-1",
  "animate-card-2",
  "animate-card-3",
  "animate-card-4",
]

const App = () => {
  const { latestReading, history, isLoading, error } = useReadings()

  return (
    <div className="min-h-screen">
      <div className="animate-header">
        <Header
          isConnected={!error}
          lastUpdated={latestReading?.timestamp_servidor}
        />
      </div>

      <main className="max-w-7xl mx-auto px-8 py-6 flex flex-col gap-8">

        {error && (
          <div className="animate-error">
            <Card style={{ borderRadius: "14px" }}>
              <div className="flex items-center gap-3 px-5 py-3">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "#ef4444" }}
                />
                <div>
                  <span className="text-sm font-semibold" style={{ color: "#dc2626" }}>
                    Sin conexión con la API —{" "}
                  </span>
                  <span className="text-sm" style={{ color: "#f87171" }}>
                    {error}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        )}

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p
              className="text-xs font-bold text-gray-500 uppercase"
              style={{ letterSpacing: "0.12em" }}
            >
              Lecturas Actuales
            </p>
            <p className="text-xs font-medium" style={{ color: "#a0a0a0" }}>
              {isLoading
                ? "Obteniendo datos..."
                : latestReading
                ? "Datos en tiempo real"
                : "Esperando conexión"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SENSOR_KEYS.map((key, index) => (
              <div key={key} className={CARD_ANIMATION_CLASSES[index]}>
                <SensorCard
                  sensorKey={key}
                  value={latestReading?.[key]}
                  isLoading={isLoading}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <p
            className="text-xs font-bold text-gray-500 uppercase"
            style={{ letterSpacing: "0.12em" }}
          >
            Historial y Asistente
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 animate-charts">
              <ChartsPanel history={history} />
            </div>
            <div className="lg:col-span-1 animate-ai">
              <AiAssistant sensorContext={latestReading} />
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}

export default App