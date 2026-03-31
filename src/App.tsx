import { useState } from "react"
import ParameterForm from "./components/ParameterForm"
import { runSimulation } from "./services/api"
import { type SimulationParams } from "./types/Simulation"
import "./App.css"

function App() {

  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const startSimulation = async (params: SimulationParams) => {

    setLoading(true)

    try {
      const imageUrl = await runSimulation(params)
      setImage(imageUrl)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">

      <h1 className="title">🔥 Heat Simulation</h1>

      <div className="card">
        <ParameterForm onRun={startSimulation} />
      </div>

      {loading && <p className="loading">Simulation running...</p>}

      {image && (
        <div className="result-card">
          <h2>Result</h2>
          <img src={image} alt="Heat simulation" className="result-image"/>
        </div>
      )}

    </div>
  )
}

export default App