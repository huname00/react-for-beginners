import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function MovieDetail({id, coverImg, title, year, rating, runtime, language, summary, genres}) {
  return <div>
        <img src={coverImg} alt={title}></img>
        <h2>
          Title: <Link to={`/movie/${id}`}>{title}</Link>
        </h2>
        <p>Year: {year}</p>
        <p>Rating: {rating}</p>
        <p>Runtime: {runtime}</p>
        <p>language: {language}</p>
        <p>{summary}</p>
        <p><strong>Genres</strong></p>
        <ul>
            {genres.map(g => <li key={g}>{g}</li>)}
        </ul>
      </div>;
}

MovieDetail.propTypes = {
  id: PropTypes.number.isRequired,
  coverImg: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  year: PropTypes.number.isRequired,
  rating: PropTypes.number.isRequired,
  runtime: PropTypes.number.isRequired,
  language: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  genres: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default MovieDetail;