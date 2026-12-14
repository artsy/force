import { createContext, useContext } from "react"

/**
 * True while a slide is being turned into a picture, so animated parts can
 * show their final state instead of a frame mid-animation.
 */
export const FramedStoryCaptureContext = createContext({ isCapturing: false })

export const useFramedStoryCapture = () => {
  return useContext(FramedStoryCaptureContext)
}
