import { useState } from "react"
import { type SimulationParams } from "../types/Simulation"
import "./ParameterForm.css"

interface Props {
  onRun: (params: SimulationParams) => void
}

export default function ParameterForm({ onRun }: Props) {

  const [params, setParams] = useState<SimulationParams>({
    width: 1,
    height: 1,
    h: 0.01,
    dt: 0.00001,
    a: 0.32,
    timeSteps: 10000,
    isParallel: false,
    boundaries: {
      leftType: 1,
      rightType: 1,
      topType: 2,
      bottomType: 2,
      leftValue: 342,
      rightValue: 542,
      topValue: 0,
      bottomValue: 0
    }
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value, type, checked } = e.target

    if (name in params.boundaries) {
      setParams({
        ...params,
        boundaries: {
          ...params.boundaries,
          [name]: Number(value)
        }
      })
      return
    }

    setParams({
      ...params,
      [name]: type === "checkbox" ? checked : Number(value)
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onRun(params)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>

      <h2>Simulation Parameters</h2>

      {/* Geometry */}
      <div className="section">
        <h3>Geometry</h3>

        <div className="grid-2">

          <div className="field">
            <label>Width</label>
            <input name="width" value={params.width} onChange={handleChange}/>
          </div>

          <div className="field">
            <label>Height</label>
            <input name="height" value={params.height} onChange={handleChange}/>
          </div>

        </div>
      </div>

      {/* Grid parameters */}
      <div className="section">
        <h3>Grid Settings</h3>

        <div className="grid-3">

          <div className="field">
            <label>Grid Step (h)</label>
            <input name="h" value={params.h} onChange={handleChange}/>
          </div>

          <div className="field">
            <label>Time Step (dt)</label>
            <input name="dt" value={params.dt} onChange={handleChange}/>
          </div>

          <div className="field">
            <label>Time Steps</label>
            <input name="timeSteps" value={params.timeSteps} onChange={handleChange}/>
          </div>

        </div>
      </div>

      {/* Physical parameters */}
      <div className="section">
        <h3>Physical Parameters</h3>

        <div className="grid-2">

          <div className="field">
            <label>Thermal Diffusivity (a)</label>
            <input name="a" value={params.a} onChange={handleChange}/>
          </div>

        </div>
      </div>

      {/* Boundary conditions */}
      <div className="section">
        <h3>Boundary Conditions</h3>

        <table className="boundary-table">

          <thead>
            <tr>
              <th>Side</th>
              <th>Type</th>
              <th>Value</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Left</td>
              <td>
                <input name="leftType" value={params.boundaries.leftType} onChange={handleChange}/>
              </td>
              <td>
                <input name="leftValue" value={params.boundaries.leftValue} onChange={handleChange}/>
              </td>
            </tr>

            <tr>
              <td>Right</td>
              <td>
                <input name="rightType" value={params.boundaries.rightType} onChange={handleChange}/>
              </td>
              <td>
                <input name="rightValue" value={params.boundaries.rightValue} onChange={handleChange}/>
              </td>
            </tr>

            <tr>
              <td>Top</td>
              <td>
                <input name="topType" value={params.boundaries.topType} onChange={handleChange}/>
              </td>
              <td>
                <input name="topValue" value={params.boundaries.topValue} onChange={handleChange}/>
              </td>
            </tr>

            <tr>
              <td>Bottom</td>
              <td>
                <input name="bottomType" value={params.boundaries.bottomType} onChange={handleChange}/>
              </td>
              <td>
                <input name="bottomValue" value={params.boundaries.bottomValue} onChange={handleChange}/>
              </td>
            </tr>

          </tbody>

        </table>
      </div>

      <div className="parallel">
        <label>Parallel Mode</label>
        <input
          type="checkbox"
          name="isParallel"
          checked={params.isParallel}
          onChange={handleChange}
        />
      </div>

      <button className="run-btn" type="submit">
        Run Simulation
      </button>

    </form>
  )
}