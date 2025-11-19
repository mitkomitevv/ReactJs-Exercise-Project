import { Link } from "react-router";

export default function GameCard({
    _id,
    title,
    genre,
    imageUrl
}) {
    return (
        <div className="game">
            <img src={imageUrl} alt={title} />
            <div className="details-overlay">
                <p className="name">{title}</p>
                <p className="genre">{genre}</p>
                <Link className="details-button" to={`/games/${_id}/details`}>Details</Link>
            </div>
        </div>
    );
}