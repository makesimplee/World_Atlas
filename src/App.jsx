
import { createBrowserRouter,RouterProvider } from "react-router-dom";


import {Home} from "./pages/Home.jsx";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Country } from "./pages/Country";
import { ErrorPage } from "./pages/ErrorPage.jsx";
import { CountryDetails } from "./components/Layout/CountryDetails.jsx";

import "./App.css";

import { AppLayout } from "./components/Layout/AppLayout.jsx";

const App = () =>{

      const router = createBrowserRouter([
        {
            path:"/",
            element:<AppLayout/>,
            errorElement:<ErrorPage/>,
            children:[

        {
            path:"/",
            element:<Home/>,
        },
        {
            path:"/about",
            element:<About/>,
        },
        {
            path:"/country",
            element:<Country/>,
        },
        {
            path:"/country/:id",
            element:<CountryDetails/>,
        },
        {
        path:"/contact",
        element:<Contact/>,
        },
    ],},
    ]);





    return(
        <>
       <RouterProvider router={router}>

       </RouterProvider>
        </>
    )
}

export default App;
