import { RigidBody, CuboidCollider } from "@react-three/rapier";
import { CarModel } from "./Model";
const CarControls = () => {
  return (
   <>
    <RigidBody colliders={false}>
        <CuboidCollider
          args={[0.7, 0.4, 1.53]}
          position={[-0.21, 2, 0.35]}
         />
         <CuboidCollider
          args={[0.7, 0.4, 0.8]}
          position={[-0.21, 2.8, 0.58]}/>
        <CarModel position={[0, 1.6, 0]}/>

        </RigidBody>
        </>
  )
}

export default CarControls