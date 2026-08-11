import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MovieDetail from "../components/MovieDetail";

function Detail(){
  const [loading, setLoading] = useState(true);
  const [movie, setMovie] = useState([]);
  const {id} = useParams();
  const getMovie = async() => {
    const json = await(
      await fetch(`https://movies-api.accel.li/api/v2/movie_details.json?movie_id=${id}`)
    ).json();
    setMovie(json.data.movie);
    setLoading(false);
  };
  useEffect(() => {
    getMovie();
  }, []);
  console.log(movie);
  return (
    <div>
      {loading ? <h1>Loading...</h1> : 
      <MovieDetail
        key={movie.id}
        id={movie.id}
        coverImg={movie.medium_cover_image} 
        title={movie.title} 
        year={movie.year}
        rating={movie.rating}
        runtime={movie.runtime}
        language={movie.language}
        summary={movie.description_full} 
        genres={movie.genres} 
      />}
    </div>
  );
}
export default Detail;