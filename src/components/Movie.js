import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function Movie({id, coverImg, title, rating, runtime, summary, genres}) {
  return <div>
        <img src={coverImg} alt={title}></img>
        <h2>
          Title: <Link to={`/movie/${id}`}>{title}</Link>
        </h2>
        <p>Rating : {rating}</p>
        <p>Runtime : {runtime} Minutes</p>
        <p>{summary}</p>
        <p><strong>Genres</strong></p>
        <ul>
            {genres.map(g => <li key={g}>{g}</li>)}
        </ul>
      </div>;
}

Movie.propTypes = {
  id: PropTypes.number.isRequired,
  coverImg: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  summary: PropTypes.string.isRequired,
  genres: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default Movie;