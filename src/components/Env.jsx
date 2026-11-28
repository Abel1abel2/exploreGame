import { Sky } from "@react-three/drei"

const Env = () => {
  return (
    <>
       <fog attach="fog" args={["white",0, 30]} />
       <Sky  sunPosition={[100, 10, 100]} distance={1000} inclination={100} />
    </>
  )
}

export default Env