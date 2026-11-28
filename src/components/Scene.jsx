

const Scene = () => {
    
  return (
    <>
    <mesh position={[0, -1.39, 0]}  receiveShadow scale={[100, 1, 100]}>
        <boxGeometry />
        <meshStandardMaterial color="orange"/>
    </mesh>

   
    
    </>
  )
}

export default Scene