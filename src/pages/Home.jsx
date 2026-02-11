import { useEffect } from "react";
import Navbar from "../components/Navbar/Navbar";
import MovieCard from "../components/MovieCard/MovieCard";

function Home(){
  const movie = {
    
  "Title":"Guardians of the Galaxy Vol. 2",
  "Year":"2017",
  "Type":"Action,Adventure,Comedy",
  "Poster":"https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_SX300.jpg"
  }
   return(
    <>
      <MovieCard
          {...movie}
      />
      {/* <MovieCard
          {...movie}
      />
     <MovieCard
          {...movie}
      />
      */}
     
    </>
   )
}


export default Home;