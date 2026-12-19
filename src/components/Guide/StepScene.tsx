"use client"

import StepLegend from "./StepLegend"
import StepStage from "./StepStage"

type StepSceneProps = {
  id: string
  title: string
  legend: string[]
  priority?: boolean
}

/** Animation mit Legende */
const StepScene = (props: StepSceneProps) => (
  <StepStage {...props}>
    {(jump, current) => (
      <StepLegend
        legend={props.legend}
        current={current}
        onJump={jump}
        className="p-3 sm:grid-cols-2 md:px-6 md:pt-5"
      />
    )}
  </StepStage>
)

export default StepScene
