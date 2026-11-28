import { AccumulativeShadows, Environment, RandomizedLight } from "@react-three/drei"

const Light = () => {
  return (
   <>
  
   {/* <AccumulativeShadows 
    temporal//it accumulate in each frame
    frames={100}//this show quality
    scale={12}//the size of the floor
    color="orange"//the floor color
    opacity={1.5}//the shadow opacity
    colorBlend={2}
    toneMapped={true}
    alphaTest={0.75}
   >

    <RandomizedLight 
            intensity={Math.PI}
            amount={8}
            radius={4}
            ambient={0.5}
            position={[5, 5, -10]}
            bias={0.001}/>
            
   </AccumulativeShadows> */}

   <Environment preset="city" />
   </>
  )
}

export default Light