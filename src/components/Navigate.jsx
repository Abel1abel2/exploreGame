import { OrbitControls } from "@react-three/drei"

const Navigate = () => {
  return (
   <>
   <OrbitControls enablePan minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
   </>
  )
}

export default Navigate