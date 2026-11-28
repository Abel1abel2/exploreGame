import { Canvas } from "@react-three/fiber"
import Scene from "./components/Scene"
import Light from "./components/Light"
import Navigate from "./components/Navigate"


import { CuboidCollider, Physics, RigidBody } from "@react-three/rapier"
import CarControls from "./components/CarControls"
import { OrbitControls } from "@react-three/drei"




const App = () => {
  return (
    <div className=" w-full h-full">
      <Canvas  camera={{ position: [0, 1.5, 5], fov: 50 }} shadows>
     
        
        <Light/>  
        <Physics debug>
          {/* floor */}
        <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
         args={[50, 0.5, 50]}
         position={[0, -1.39, 0]}
       />
        <Scene/>
        </RigidBody>

          <RigidBody type="fixed" colliders={false} >
             <CuboidCollider
              position={[0, 0, -30]}
         args={[5, 2.5, 5]}
        
       />
             <mesh position={[0, 0, -30]}  receiveShadow >
        <boxGeometry args={[10,5,10]} />
        <meshStandardMaterial color="red"/>
    </mesh>
          </RigidBody>
          {/* car */}
        <CarControls/>
        </Physics>
       <Navigate/>
       {/* <Env/>  */}
      <OrbitControls/>
      </Canvas>
    </div>
  )
}

export default App