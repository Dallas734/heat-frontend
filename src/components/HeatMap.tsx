import Plot from "react-plotly.js"

interface Props {
  data: number[][] | null
}

export default function HeatMap({ data }: Props) {

  if (!data) return null

  return (
    <Plot
      data={[
        {
          z: data,
          type: "heatmap",
          colorscale: "Jet"
        }
      ]}
      layout={{
        // text: "Temperature Distribution",
        width: 600,
        height: 600
      }}
    />
  )
}