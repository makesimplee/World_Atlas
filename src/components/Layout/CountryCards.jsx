import { NavLink } from "react-router-dom";
import { BsFillArrowRightSquareFill } from "react-icons/bs";


export const CountryCards=({country})=>{
const {name,flags,population,region,capital} =country;
return (
<li className="country-card card">
  <div className="container-card bg-white-box">
   <img src={flags.svg} alt={flags.alt} />
   <div className="countryInfo">
    <p className="card-title">
    
    {name.common.length>10 ? name.common.slice(0,10)+"..." 
    : name.common}
    </p>
    <p><span className="card-discription">Population:</span>{population.toLocaleString()}</p>
    <p><span className="card-discription">Region:</span>{region}</p>
    <p><span className="card-discription">Capital:</span>{capital[0]}</p>

    <NavLink to={`/country/${name.common}`}>
    <button>Read More  <BsFillArrowRightSquareFill /> </button>
    </NavLink>

   </div>
  </div>
</li>
    );
};