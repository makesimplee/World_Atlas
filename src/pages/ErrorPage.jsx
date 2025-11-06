import { useRouteError } from "react-router-dom"
import { NavLink } from "react-router-dom";
import "../App.css";

export const ErrorPage =()=>{

    const error = useRouteError();
    console.log(error);
    return(
        <>
            <h1>OOPS,Error here</h1>
            <NavLink to="/"><button className="back_btn">Go To Home</button></NavLink>
        </>
    );
}