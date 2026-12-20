import { useGLTF } from '@react-three/drei'
import React, { useRef } from 'react'
// import skyScene from '../assets/3d/galactic_incident.glb'
import skyScene from '../assets/3d/skyfinal.optimized.glb'

import { useFrame } from '@react-three/fiber';


const Sky = () => {
    const sky = useGLTF(skyScene);

    const skyRef = useRef();

    useFrame((_, delta)=>{  ////delta comes directly by passing it as a second parameter in useFrame
        skyRef.current.rotation.y += 0.05 * delta;
    })

  return (
    <mesh ref={skyRef} position={[0,0,0]} scale={[5,5,10]}>
        <primitive object={sky.scene} />
    </mesh>
  )
}

export default Sky
