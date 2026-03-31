import axios from "axios"
import { type SimulationParams } from "../types/Simulation"

// const API_URL: string = import.meta.env.VITE_API_URL

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const runSimulation = async (params: SimulationParams): Promise<string> => {

  const response = await apiClient.post(
    `/heat/simulate`,
    params,
    {
      responseType: "blob"
    }
  )

  const imageUrl = URL.createObjectURL(response.data)

  return imageUrl
}