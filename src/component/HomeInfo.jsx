import React from 'react'
import { Link } from 'react-router-dom';
const InfoBox = ({text, link , btnText}) => (
    <div className='info-box'>
        <p className='font-medium sm-text-xl text-center'>{text}</p>
        <Link to={link} className='neo-brutalism-white neo-btn'>
            {btnText}
            <span
                className="action-arrow"
                aria-hidden="true"
            />
        </Link>

    </div>
)


const renderContent = {
    1:(
          <InfoBox text="From backend development and cloud-powered applications to algorithmic problem-solving, I've worked across different layers of software engineering. I enjoy connecting the dots and building things that work beyond just the code."
       link="/projects"
       btnText="Visit my portfolio"
          
       />
        
    ),
    2:(
       <InfoBox text="Been on the other side of deadlines, APIs, and production bugs. Now exploring computer science at a deeper level at MANIT — still building, still breaking, still learning." 
       link="/about"
       btnText="Learn More"
       
       />
    ),
    3:(
      <h1 className='w-[calc(100%-2rem)] max-w-[500px] text-sm sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-4 sm:px-8 text-white mx-4'>
            Hey, I am <span className='font-semibold'>Rishi</span>👨🏻‍💻
            <br /> From algorithms to applications, I love the art of turning complex problems into elegant engineering solutions.
        </h1>
       
      
    ),
    4:(
        <InfoBox text="Feel free to reach out—I'm ready to make a meaningful impact." 
       link="/contact"
       btnText="Let's Communicate"
       
       />
    ),
}



const HomeInfo = ({currentStage}) => {
  return renderContent[currentStage] || null;
}

export default HomeInfo
