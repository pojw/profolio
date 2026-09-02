


export default function Card({details}){

    return(
        <a className="card" href={details.link}>
            <h2>{details.name}</h2>
            <div className="image-placeholder">Image placeholder</div>
            <p>{details.description}</p>
            <div className="skills">
                <strong>Skills:</strong>
                {details.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                ))}
            </div>
        </a>
    )
}
