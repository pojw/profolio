import PortHeader from "./header"
import projects from "./projects.json"


import Card from "./cards"
import "./styles.css"
export default function Home() {
  return (
    <div className="container">
      <PortHeader></PortHeader>

{/* cards */}
      <div className="cards-grid">


      {projects.map((project,index)=>{
        return(
        <Card details={project} key={index}></Card>
      )}
    
    )}
  

      </div>
      
    </div>
  );
}
