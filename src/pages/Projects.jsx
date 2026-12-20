import React, { Suspense } from 'react'
import { projects } from '../constants'
import { Link } from 'react-router-dom';
import { arrow } from '../assets/icons';
import CTA from '../component/CTA';
import { Canvas } from '@react-three/fiber';
import Sky from '../models/Sky';

const Projects = () => {
  return (
  <section className='relative min-h-screen'>
    <div className='fixed inset-0 z-0 pointer-events-none'>
      <Canvas
        camera={{ position: [0, 0, 10], near: 0.1, far: 1000 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: window.innerWidth >= 768,
          powerPreference: 'high-performance'
        }}
        className='h-full w-full'
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <Sky />
        </Suspense>
      </Canvas>
      <div className='absolute inset-0 bg-slate-100/75 dark:bg-slate-950/70' />
    </div>

    <div className='relative z-[1] max-container text-slate-700 dark:text-slate-200 [&_.cta-text]:text-slate-700 dark:[&_.cta-text]:text-slate-200'>
      <h1 className='head-text'>My <span className='blue-gradient_text font-semibold drop-shadow'>Projects</span></h1>
    
      <div className='mt-5 flex flex-col gap-3 text-slate-500 text-justify'>
        <p>In the domain of web development, I've consistently directed my efforts towards reverse engineering. The majority of my projects are products of self-learning, driven by the invaluable support and diverse perspectives within the developer community. This approach has not only enhanced my skill set but also allowed me to explore various innovative solutions through collaborative endeavors and shared knowledge.</p>
      </div>

      <div className='flex flex-wrap my-20 gap-16'>
        {projects.map((project)=>(
          <div key={project.name} className='lg:w-[400px] w-full'>
            <div className='block-container w-12 h-12'>
              <div className={`btn-back rounded-xl ${project.theme}`}/>
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img src={project.iconUrl} alt="project icon" className='w-1/2 h-1/2 object-contain' />
              </div>
            </div>

            <div className='mt-5 flex flex-col'>
              <h4 className='text-2xl font-poppins font-semibold'>
                {project.name}
              </h4>
              <p className='mt-2 text-slate-500'>{project.description}</p>
              <div className='mt-5 flex items-center gap-2 font-poppins'>
                <Link
                to={project.link}
                target='_blank'
                rel='noopener noreferrer'
                 className="font-semibold">
                 Live Link
                </Link>
                <img src={arrow} alt="altr" className='w-4 h-4 object-contain' />
              </div>
            </div>
          </div>
        ))}
      </div>

    
       
          <hr className='border-slate-200'/>
          <CTA/>
    </div>
    </section>
  )
}

export default Projects
