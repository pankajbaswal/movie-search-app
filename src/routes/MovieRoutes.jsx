import { Route, Routes } from "react-router-dom";
import MovieDetails from "../pages/MovieDetails";
import Home from "../pages/Home";


function MovieRoutes(){
    return(
        <>
          <Routes>
             <Route path="/" element={<Home/>} />
             <Route path="/movie/:name" element ={<MovieDetails/>} />
          </Routes>
        </>
    )
}


export default MovieRoutes;