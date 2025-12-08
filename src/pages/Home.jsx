import React from 'react'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../components/Loader'
// import { Sky } from '@react-three/drei';


import Island from '../Models/island';
import Sky from '../Models/sky';
// import { Sky } from '@react-three/drei';


        {/* <div className='absolute top-28 left-0 right-0 z-10 flex items-center justify-center '>
            Popup
        </div> */}

const Home = () => {

  // Function

  const adjustIslandForScreenSize = () =>{
    let screenScale = null;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if(window.innerWidth <= 768){
      // guess so medium screens 
      screenScale = [0.9,0.9,0.9];
      // screenPosition = [0, -6.5, -43];
    }
    else{
      // Larger Screens
      screenScale = [1, 1, 1];
      // screenPosition = [0, -6.5, -43];     
    }

    return {screenScale, screenPosition, rotation};
  }

  // const [IslandScale, IslandPosition, IslandRotation] = adjustIslandForScreenSize();

  const { screenScale: IslandScale, screenPosition: IslandPosition, rotation: IslandRotation } 
  = adjustIslandForScreenSize();


  return (
    <section className='w-full h-screen relative'>

        <Canvas 
         className='w-full h-screen bg-transparent'
         camera={{near: 0.1, far:1000}}
          
         
        >

            <Suspense fallback={<Loader/>}>

                <directionalLight 
                  position={[1, 1, 1]} intensity={2}
                />

                <ambientLight
                  intensity={0.5}
                />

                <pointLight/>

                <spotLight/>

                <hemisphereLight
                  skyColor = "#b1e1ff" groundColor="#00000" intensity={1}
                />

                <Sky/>
                <Island 
                  position = {IslandPosition}
                  scale = {IslandScale}
                  rotation = {IslandRotation}
                />

            </Suspense>    

        </Canvas>
    </section>
    // <div>Home</div>
  )
}

export default Home