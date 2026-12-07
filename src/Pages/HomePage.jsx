import { useEffect } from "react";
import { observer } from "mobx-react-lite";


function HomePage() 
{
  useEffect(() => {
    
  }, []) // Variables in array will "React", run useEffect then, update webpage.

  return (
    <section className="home-page">
      <div className="home-profile-img"></div>
      <div className="home-banner">
        <h1>Haven Fricke</h1>
        <hr />
        <h3>IT, Software, & Interactive Media</h3><br /> 
        <h3 className="home-icons">
          <a href="https://www.linkedin.com/in/haven-fricke/" target="_blank"><img className="linkedin" src="/linkedin-brands.svg" title="view LinkedIn profile"/></a>
          <a href="https://x.com/havenf_gg" target="_blank"><img className="x-twitter" src="/x-twitter.svg" title="view Twitter / X profile"/></a>
          <a href="mailto:havenfricke@u.boisestate.edu" target="_blank"><img className="email" src="/envelope-solid.svg" title="email me"/></a>
          <a href="/Haven_Fricke_Software_Resume.pdf" target="_blank"><img className="file" title="view my resume" src="/file.svg"/></a>
        </h3>
      </div>
      <div className="home-content">
        <div className="info-card">
            <h3><a href="/websoftware">Full-stack and Cloud Infrastructure</a></h3>  
            <h3><a href="/iot">Infrastructure and Environment</a></h3>
            <h3><a href="/gamedev">Game Dev and Graphics</a></h3>
            <h3><a href="/gamedev">Networking and Multiplayer</a></h3>
            <h3><a href="/iot">Hardware and Edge Systems</a></h3>
            <br />
            <br />
        </div>
      </div>
    </section>
  )
}

export default observer(HomePage);