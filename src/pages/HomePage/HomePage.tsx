import { useEffect, useState } from 'react';
import './HomePage.css'
import TSLine from './TSLine';
import ProjectCarousel from './ProjectCarousel/ProjectCarousel';

const HomePage = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true); // triggers animation on mount
    }, []);
    return (
        <div className={`page ${animate ? "fade-in" : ""}`}>
            <div className='home'>
                <div className='heading'>
                    <h1>Hi, I'm <span>Benny</span>!</h1>
                    <h2>An aspiring software engineer</h2>
                </div>
                <div className='spacing'></div>
                <div className='body'>
                    <div className='summary'>
                        <h2>Summary</h2>
                        <p>I am an aspiring software engineer passionate about leveraging technology to solve meaningful problems and make a positive impact. I enjoy building solutions that are both efficient and user-friendly. I am eager to apply my skills in real-world projects, continuously learn, and contribute to technology that helps others.</p>
                    </div>
                    <div className='techstack'>
                        <h2>Tech Stack</h2>
                        <TSLine heading='Languages'
                                items={[
                                    'Java',
                                    'Python',
                                    'C++',
                                    'TypeScript/JavaScript'
                                    ]}/>
                        <TSLine heading='Frontend'
                                items={[
                                    'React',
                                    'HTML/CSS',
                                    ]}/>
                        <TSLine heading='Backend'
                                items={[
                                    'Springboot',
                                    'PostgreSQL',
                                    'MongoDB',
                                    ]}/>
                    </div>
                    <div className='projects'>
                        <h2>Projects</h2>
                        <ProjectCarousel />
                    </div>
                
                </div>
            </div>
        </div>
    );
}
 
export default HomePage;