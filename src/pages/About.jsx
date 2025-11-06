
import countryFacts from "../api/countryData.json";

export const About = () =>{
    return(
    
        <section className="section-about container">
        <h2 className="container-title">
            Here are the Interesting Facts<br/>We're proud of
        </h2>
        
        <div className="gradient-cards">
        {
            countryFacts.map((curElem)=>{
          const {id,countryName,capital,population,interestingFact} = curElem;
             return (
                <div className="card" key={id}>
                <div className="container-card bg-yellow-box">
        <p className="card-title">{countryName}</p>
           <p className="card-discription">Capital:<span>{capital}</span></p>
             <p className="card-discription">Population:<span>{population}</span></p>
                 <p className="card-discription">interesting Fact:<span>{interestingFact}</span></p>
                </div>
            </div>
             )
            })}
              </div>
        </section>
    );
};