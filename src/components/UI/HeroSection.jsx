
import { NavLink } from "react-router-dom";
import { BsFillArrowRightSquareFill } from "react-icons/bs";

export const HeroSection=()=>{
    return(
         <main className="hero-section main">
            <div className="container grid grid-two-cols">
                <div className="hero-content"> 
                <h1 className="heading-xl">
                  Collecting flags,<br/>
                  Collecting memories
                </h1>
                <p className="paragraph" >The world is a book, waiting to read, Every journey
                plants a seed. Discover it's pages, near and far, Each country shines like a star.
                </p>
                <NavLink to="/country"><button className="btn btn-darken btn-inline bg-white-box">Start Exploring <BsFillArrowRightSquareFill /></button></NavLink>
                </div>
                <div className="hero-image">
                    <img src="/images/world1.jpg" alt="world" className="banner-image"/>
                </div>
            </div>
        </main>

    );
}