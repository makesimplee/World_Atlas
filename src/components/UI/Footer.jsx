import footerData from "../../api/footerApi.json";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";
import { IoMail } from "react-icons/io5";
import { NavLink } from "react-router-dom";


export const Footer = () =>{

    const footerIcon={
        icon1:<FaLocationDot />,
        icon2:<IoMdCall />,
        icon3:<IoMail />,
    };

    return(
        <footer className="footer-section">
        <div className="container grid grid-three-cols">
            {footerData.map((curElem,index)=>{
    const{icon,title,details}=curElem;
    return(
        <div className="footer-contact" key={index}>
            <div className="icon">{footerIcon[icon]}</div>
            <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
            </div>
        </div>
    );
   })}
 </div>

<div className="copyright-area">
<div className="container">
<div className="grid grid-two-cols">
<div className="copyright-text">
    <p>
        Copyright &copy; 2025,All Right Reserved
     <span className="footer-clr"> Vartika Dubey</span> 
    </p>
</div>
<div className="footer-menu">
    <ul>
     <li>
            <NavLink to="/" target="_blank">Home</NavLink>
        </li>
        <li>
            <NavLink to="https://www.instagram.com/_i_m_vartika/" target="_blank">Social</NavLink>
        </li>
        <li>
            <NavLink to="/contact">Contact</NavLink>
        </li>
    </ul>
</div>
</div>
</div>   
</div>
</footer>
    );
};