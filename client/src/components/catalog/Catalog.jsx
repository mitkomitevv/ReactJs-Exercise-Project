import { useEffect, useState } from "react";
import GameCard from "../game-card/GameCard";

export default function Catalog() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3030/jsonstore/games')
            .then(res => res.json())
            .then(data => setGames(Object.entries(data)))
            .catch(err => alert(err.message))
    }, [])

    return (
        <section id="catalog-page">
            <h1>Catalog</h1>

            {games.length === 0
                ? <h3 className="no-articles">No Added Games Yet</h3>
                :
                <div className="catalog-container">
                    {games.map(game => <GameCard key={game[0]} _id={game[0]} {...game[1]}/>)}
                </div>
            }
        </section>
    );
}