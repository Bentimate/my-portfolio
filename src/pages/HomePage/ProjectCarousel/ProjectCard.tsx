import './ProjectCard.css'


interface ProjectCardProps {
    imageUrl: string;
    name: string;
}

const ProjectCard = ({ imageUrl, name }: ProjectCardProps) => {
    return (
        <div className='card'>
            <img src={imageUrl}/>
            <h1 className='project-name'>{name}</h1>
            <div className='summ-description'></div>
        </div>
    );
}

export default ProjectCard;