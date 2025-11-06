import { NavLink } from "react-router-dom"
import { ImMenu } from "react-icons/im";
import {useState} from "react";


export const Header = () =>{

    const [show,setShow] = useState(false);

    const handleButtonClick=()=>{
        return setShow(!show);
    };

    return(
       <header>
        <div className="container">
            <div className="grid navbar-grid">
            <div className="logo">
           <NavLink> <img  className="img1" 
            src="/images/logo.jpg"
             alt="image" 
             height="70px"
              width="70px"  
            /></NavLink>

            </div>

            <nav className={show?"menu-mobile":"menu-web"}>
                <ul>
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                   <li>
                    <NavLink to="/About">About</NavLink>
                   </li>
                 <li>
                    <NavLink to="/country">Country</NavLink>
                 </li>
                  <li><NavLink to="/contact">Contact Us</NavLink></li>
                </ul>
            </nav>
            <div className="ham-menu"><button onClick={handleButtonClick}><ImMenu /></button></div>
            </div>
        </div>
       </header>
    )
}