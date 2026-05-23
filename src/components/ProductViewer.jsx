import useMacBookStore from "../store";
import clsx from 'clsx';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box } from "@react-three/drei";

const ProductViewer = () => {

    const{color, scale, setColor, setScale} = useMacBookStore();
  return (
    <section id='product-viewer'>
        <h2>Take a closer look</h2>

        <div className="controls">

            <p className='info'>MacbookPro 16" in {color}</p>

            <div className="flex-center gap-5 mt-5">
                <div className="color-control">
                    <div 
                        onClick={()=> setColor('#adb5bd')} 
                        className={clsx('bg-neutral-300', color === '#adb5bd' && 'active')}/>
                    <div 
                        onClick={()=> setColor('#2e2c2e')} 
                        className={clsx('bg-neutral-900', color === '#2e2c2e' && 'active')}/>
                </div>

                <div className="size-control">
                    <div 
                        onClick={()=> setScale(0.06)} 
                        className={clsx({
                        'bg-white text-black': Number(scale) === 0.06,
                        '!bg-transparent !text-white': Number(scale) !== 0.06
                        })}>
                        <p>14"</p>
                    </div>
                    <div 
                        onClick={()=> setScale(0.08)} 
                        className={clsx({
                        'bg-white text-black': Number(scale) === 0.08,
                        '!bg-transparent !text-white': Number(scale) !== 0.08
                        })}>
                        <p>16"</p>
                    </div>
                </div>
            </div>
        </div>
        
        <Canvas id="canvas" camera={{position: [0,2,5], fov: 50, near: 0.1, far:100}}>
            <Box position={[0,1,0]} scale={10*scale} material-color={color}/>

            <OrbitControls enableZoom={false}/>
        </Canvas>
    </section>
  )
}

export default ProductViewer