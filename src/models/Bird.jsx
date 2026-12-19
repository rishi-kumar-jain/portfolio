import React, { useEffect, useMemo, useRef } from 'react'
import birdScene from '../assets/3d/bird.glb';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const Bird = ({ orbitCenter = [0, -12, -30] }) => {
    const { scene, animations } = useGLTF(birdScene);
    const birdRef = useRef();
    const secondBirdRef = useRef();
    const secondBirdScene = useMemo(() => scene.clone(true), [scene]);
    const {actions} = useAnimations(animations, birdRef);      
        useEffect(()=>{
       
            actions['Take 001'].play();
       
    }, []);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime * 0.45;
    const progress = (Math.sin(time) + 1) / 2;

    const x = orbitCenter[0] - 24 + progress * 48;
    const y = orbitCenter[1] + 12 + Math.sin(progress * Math.PI) * 8;
    const z = orbitCenter[2] - 8;
    const movingRight = Math.cos(time) > 0;

    birdRef.current.position.set(x - 2.5, y - 1, z);
    secondBirdRef.current.position.set(x + 2.5, y + 0.8, z - 1);

    birdRef.current.rotation.y = movingRight ? 0 : Math.PI;
    secondBirdRef.current.rotation.y = birdRef.current.rotation.y;
    birdRef.current.rotation.z = Math.sin(time * 2) * 0.06;
    secondBirdRef.current.rotation.z = -birdRef.current.rotation.z;
  });

  return (
    <>
      <mesh scale={[.025,.025,.025]} ref={birdRef}>
        <primitive object={scene} />
      </mesh>
      <mesh scale={[.025,.025,.025]} ref={secondBirdRef}>
        <primitive object={secondBirdScene} />
      </mesh>
    </>
        
    
  )
}

export default Bird
