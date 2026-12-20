
import React, { useEffect, useState } from 'react'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

import { skills, experiences } from './../constants/index';
import CTA from '../component/CTA';
import Sky from '../models/Sky';

const phrases = [
  "Building software that solves real problems.",
  "Exploring systems beyond the surface.",
  "Turning complex ideas into practical solutions.",
  "Always learning. Always engineering."
];

const About = () => {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing animation
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!deleting && text === currentPhrase) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text === '') {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      timeout = setTimeout(() => {
        setText(
          currentPhrase.substring(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }, deleting ? 35 : 65);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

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

      <div className='relative z-[1] max-container text-[#c7cbd1] [&_.cta-text]:text-[#c7cbd1]'>

      {/* Introduction */}
      <h1 className='head-text text-[#e2e5e9] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]'>
        Hello, I am{' '}
        <span className='font-semibold text-[#e2e5e9] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]'>
          Rishi
        </span>
      </h1>

      {/* Animated tagline */}
      <div className='mt-6 mb-8 min-h-[55px] flex items-center'>
        <h2 className='text-xl sm:text-2xl font-semibold text-[#c7cbd1]'>
          {text}
          <span className='inline-block ml-1 w-[2px] h-6 bg-blue-500 animate-pulse align-middle' />
        </h2>
      </div>

      {/* About content */}
      <div className='max-w-5xl flex flex-col gap-6 text-[#c7cbd1] text-base sm:text-lg leading-8 text-justify'>

        <p>
          I'm a Software Development Engineer specializing in backend
          and AI-driven systems. I work with{' '}
          <span className='blue-gradient_text font-semibold'>
            Python, FastAPI, C#, ASP.NET Core
          </span>
          , and production databases to build reliable enterprise applications.
          My experience includes developing APIs, microservices, PostgreSQL
          systems, AWS-integrated workflows, Dockerized services, and
          complete modules for HR and recruitment platforms.
          I am Microsoft Certified: Azure Fundamentals (AZ-900).
        </p>

        <p>
          At{' '}
          <span className='blue-gradient_text font-semibold'>Incedo Inc.</span>,
          I have owned end-to-end backend modules, including the Intellihire
          ATS system. I use{' '}
          <span className='blue-gradient_text font-semibold'>
            Large Language Models and Generative AI
          </span>
          to generate role-specific assessments and have delivered systems
          with PostgreSQL, SQL Server, AWS Lambda, API Gateway,
          EventBridge, CloudWatch, and Docker.
        </p>

        <p>
          Currently, I'm pursuing my{' '}
          <span className='blue-gradient_text font-semibold'>
            M.Tech in Computer Networks
          </span>{' '}
          at{' '}
          <span className='blue-gradient_text font-semibold'>
            NIT Bhopal
          </span>
          , under the Computer Science and Engineering Department.
          I'm deepening my understanding of computer networks and
          networking systems while actively studying{' '}
          <span className='blue-gradient_text font-semibold'>
            machine learning
          </span>
          , including its concepts, mathematical foundations, models,
          and practical applications.
        </p>

        <p>
          Beyond academics and development, I enjoy tackling challenging
          DSA problems, exploring new technologies, experimenting with
          ideas, and continuously strengthening my engineering
          fundamentals. I believe in clean code, logical thinking,
          and learning by building.
        </p>

        <p className='text-[#e2e5e9] font-semibold'>
          Still curious. Still building. Always looking beyond the obvious.
        </p>

      </div>

      {/* Skills */}
      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text text-[#e2e5e9]'>My Skills</h3>

        <div className='mt-10 sm:mt-16 flex flex-wrap justify-center sm:justify-start gap-6 sm:gap-12'>
          {skills.map((skill) => (
            <div key={skill.name} className='block-container w-20 h-20'>
              <div className='btn-back rounded-xl' />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className='w-1/2 h-1/2 object-contain'
                  loading='lazy'
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Work Experience */}
      <div className='py-16'>
        <h3 className='subhead-text text-[#e2e5e9]'>Work Experience</h3>

        <div className='mt-5 flex flex-col gap-3 text-[#c7cbd1]'>
          <p>
            From contributing to production applications to solving
            real-world engineering challenges, here's a look at my
            professional journey so far.
          </p>
        </div>

        <div className='mt-12 flex'>
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                dateClassName='text-slate-100 font-semibold'
                icon={
                  <div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className={
                        experience.iconFill
                          ? 'w-full h-full object-cover'
                          : 'w-[80%] h-[60%] object-contain'
                      }
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: '8px',
                  borderStyle: 'solid',
                  borderBottomColor: experience.iconBg,
                  boxShadow: '0 10px 30px rgba(15, 23, 42, 0.28)',
                  background: 'rgba(15, 23, 42, 0.94)',
                  color: '#e2e8f0'
                }}
                iconStyle={{
                  background: experience.iconBg
                }}
              >
                <div>
                  <h3 className='text-white text-xl font-poppins font-semibold'>
                    {experience.title}
                  </h3>
                  <p className='text-sky-300 font-medium font-base' style={{ margin: 0 }}>
                    {experience.company_name}
                  </p>
                </div>

                <ul className='my-5 list-disc ml-5 space-y-2'>
                  {experience.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className='text-slate-300 font-normal pl-1 text-sm'
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <hr className='border-slate-200' />
      <CTA />
      </div>
    </section>
  );
};

export default About;
