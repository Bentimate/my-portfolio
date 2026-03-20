import './ProjectCarousel.css'
import ProjectCard from './ProjectCard';
import { useState } from 'react';

import pic from '../../../assets/project-jionus.png'
import dog1 from '../../../assets/dog1.jpg'
import dog2 from '../../../assets/dog2.jpg'
import dog3 from '../../../assets/dog3.jpg'
import pic2 from '../../../assets/project-weatherdashboard.png'
import pic3 from '../../../assets/project-tictactoe.png'

const ProjectCarousel = () => {
    const projs = [
        [pic, 'JioNUS'],
        [dog1, 'Dog One'],
        [dog2, 'Dog Two'],
        [dog3, 'Dog Three'],
        [pic2, 'Weather Dashboard'],
        [pic3, 'Tic-Tac-Toe']
    ];
    const [currIdx, setCurrIdx] = useState<number>(0);

    function handlePrev() {
        setCurrIdx((currIdx - 1 + projs.length) % projs.length);
    }

    function handleNext() {
        setCurrIdx((currIdx + 1) % projs.length);
    }
    return (
        <div className='carousel'>
            {projs.map((proj) => {
                return <ProjectCard imageUrl={proj[0]} name={proj[1]}/>
            })}
            {/* <button className='prev' onClick={handlePrev}>{'<'}</button>
            <button className='next' onClick={handleNext}>{'>'}</button> */}
        </div>
    );
}
 
export default ProjectCarousel;