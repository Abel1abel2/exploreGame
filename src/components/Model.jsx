

import { useGLTF } from '@react-three/drei'

export function CarModel(props) {
  const { nodes, materials } = useGLTF('/assets/carModel.glb')
  return (
    <group {...props} dispose={null} scale={0.09}  rotation={[0, -Math.PI / 2, 0]} >
      <group scale={0.111}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001.geometry}
          material={materials.body}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_1.geometry}
          material={materials.rubber}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_2.geometry}
          material={materials.glass}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_3.geometry}
          material={materials.interior}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_4.geometry}
          material={materials.number}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_5.geometry}
          material={materials.chrome}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_6.geometry}
          material={materials.lights}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_7.geometry}
          material={materials.chest}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.car_body_body_0001_8.geometry}
          material={materials.wheels}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.frontLwheel.geometry}
        material={materials.wheels}
        scale={0.111}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.backLwheel.geometry}
        material={materials.wheels}
        scale={0.111}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.backRwheel.geometry}
        material={materials.wheels}
        scale={0.111}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.frontRwheel.geometry}
        material={materials.wheels}
        scale={0.111}
      />
    </group>
  )
}

useGLTF.preload('/assets/carModel.glb')
