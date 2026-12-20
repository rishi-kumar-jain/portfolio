import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../component/Loader'
//suspense used as the wrapper for rendering the loading screen
//Loader - while the 3d model is loading even if optimised will take some time in 
//loading so used this
import Island from '../models/Island'
import { AdaptiveDpr } from '@react-three/drei'
import Sky from './../models/Sky';
import Bird from './../models/Bird';
import Plane from './../models/Plane';
import HomeInfo from './../component/HomeInfo';








const Home = () => {  
  const [isRotating , setIsRotating] = useState(false);

  const [currentStage, setCurrentStage] = useState(1); 
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const adjustIslandForScreenSize = () =>{
    let screenScale=null;
    let screenPosition = [0, -12, -30];
    let rotation = [0.1, 1, 0];

    if(viewportWidth < 768){
      screenScale = [1, 1, 1];
      screenPosition = [0, -2, -25];
      
    }else{
      screenScale = [3, 5, 4];
    }

    return [screenScale, screenPosition, rotation];
  }


  const adjustPlaneForScreenSize = () =>{
    let screenScale,  screenPosition ;


    if(viewportWidth < 768){
      screenScale = [1.5, 1.5, 1.5];
      screenPosition=[0 , -1.5, 0];
      
    }else{
      screenScale = [3, 3,3];
      screenPosition=[0 , -4, -4]
      
    }

    return [screenScale, screenPosition];
  }




  const [islandScale, islandPosition, rotation] = adjustIslandForScreenSize();
  const [planeScale, planePosition] = adjustPlaneForScreenSize();

  return (
    
    <section className='w-full h-[100svh] min-h-[480px] relative overflow-hidden'>
    <div className='absolute top-20 sm:top-28 left-0 right-0 z-10 flex items-center justify-center'>
      {currentStage && <HomeInfo currentStage={currentStage} />}
    </div>

     <Canvas 
     className={`w-full h-full bg-transparent ${isRotating ? 'cursor-grabbing' :' cursor-grab'}`}
     camera={{near: 0.1, far: 1000}}
     dpr={[1, 1.5]}
     gl={{
       alpha: true,
       antialias: false,
       powerPreference: 'high-performance'
     }}>

      <Suspense fallback={<Loader />}>
        <AdaptiveDpr />

        {/* sunlight */}
        <directionalLight position={[1,1,1]} intensity={2}/>

        <ambientLight intensity={0.5}/>
        
        <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={1}/>
        {/* <OrbitControls /> */}

        <Bird orbitCenter={islandPosition} />

        <Sky 
        isRotating = {isRotating}/>
        
        <Island 
        position={islandPosition}
        scale={islandScale}
        rotation={rotation}
        isRotating={isRotating}
        setIsRotating={setIsRotating}
        setCurrentStage={setCurrentStage}
        />
       {/* <Plane 
       isRotating={isRotating}
       position={planePosition}
       scale={planeScale}
       rotation={[0,20,0]}

       /> */}
      </Suspense>

     </Canvas>
    </section>
  )
}

export default Home
