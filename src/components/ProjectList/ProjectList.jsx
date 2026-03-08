import './ProjectList.css';

export function ProjectList({ projects }) {
    return (
        <>
        <div className="project-list">{projects.map((project, index) => (
            <img key={index} 
                className="project-item" 
                src={project.img}/>
        ))}</div>
        </>
    )
}