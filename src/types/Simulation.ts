export interface SimulationParams {
    width: number,
    height: number,
    h: number,
    dt: number,
    timeSteps: number,
    a: number,
    isParallel: boolean,
    boundaries: {
        leftType: number,
        rightType: number,
        topType: number,
        bottomType: number,
        leftValue: number,
        rightValue: number,
        topValue: number,
        bottomValue: number
    }
}

export interface SimulationResult {
  temperature: number[][]
  timeSequential: number
  timeParallel: number
  speedup: number
  efficiency: number
}