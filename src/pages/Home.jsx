import React from 'react'
import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../components/Loader'
import { OrbitControls } from '@react-three/drei';
// import { Sky } from '@react-three/drei';



import Island from '../Models/island';
import Sky from '../Models/sky';
import Bird from '../Models/Bird';
import Plane from '../Models/Plane';
// import { Sky } from '@react-three/drei';


        {/* <div className='absolute top-28 left-0 right-0 z-10 flex items-center justify-center '>
            Popup
        </div> */}

const Home = () => {

  const [isRotating, setIsRotating] = useState(false)

  // Function

  // FOr Island Adjustments :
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



//  FOr plane Adjustements :

  const adjustPlaneForScreenSize = () =>{
    // let screenScale = null;
    // let screenPosition = [0, -6.5, -43];
    // let rotation = [0.1, 4.7, 0];
    let screenScale, screenPosition;


    if(window.innerWidth <= 768){
      // guess so medium screens 
      screenScale = [1.5, 1.5, 1.5];
      // screenPosition = [0, -6.5, -43];
      screenPosition = [0, -1.5, 0];
    }
    else{
      // Larger Screens
      screenScale = [3, 3, 3];
      // screenPosition = [0, -6.5, -43]; 
      screenPosition = [0, -4, -4];    
    }

    return {screenScale, screenPosition};
  }


  // const [IslandScale, IslandPosition, IslandRotation] = adjustIslandForScreenSize();

  const { screenScale: IslandScale, screenPosition: IslandPosition, rotation: IslandRotation } 
  = adjustIslandForScreenSize();

  // const [planeScale, planePosition] = adjustPlaneForScreenSize();
  const { screenScale: planeScale, screenPosition: planePosition } 
  = adjustPlaneForScreenSize();



  return (
    <section className='w-full h-screen relative'>

        <Canvas 
         className={`w-full h-screen bg-transparent ${isRotating ? 'cursor-grabbing' : 'cursor-grab'}`}
         camera={{near: 0.1, far:1000}}
          
         
        >

            <Suspense fallback={<Loader/>}>

                <OrbitControls 
                  enableZoom={false}
                  enablePan={false}
                  rotateSpeed={0.8}
                  onStart={() => setIsRotating(true)}
                  onEnd={() => setIsRotating(false)}
                />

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

                <Bird/> 

                <Plane
                  planeScale={planeScale}
                  planePosition = {planePosition}
                  isRotating = {isRotating}
                  rotation = {[0, 20, 0]}                
                
                
                />

                <Sky/>
                <Island 
                  position = {IslandPosition}
                  scale = {IslandScale}
                  rotation = {IslandRotation}
                  isRotating = {isRotating}
                  setIsRotating = {setIsRotating}
                />



            </Suspense>    

        </Canvas>
    </section>
    // <div>Home</div>
  )
}

export default Home