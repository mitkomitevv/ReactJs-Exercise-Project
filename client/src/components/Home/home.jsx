import { useEffect, useState } from "react";
import GameCard from "../game-card/GameCard";

export default function Home() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3030/jsonstore/games')
            .then(res => res.json())
            .then(data => setGames(Object.entries(data)))
            .catch(err => alert(err.message))
    }, [])

    const latestGames = games.sort(
        (a, b) => b[1]._createdOn - a[1]._createdOn)
        .slice(0, 3)

    return (
        <>
            {/*Home Page*/}
            <section id="welcome-world">
                <div className="welcome-message">
                    <h2>ALL new games are</h2>
                    <h3>Only in </h3>
                    <img id="logo-left" src="./images/logo.png" alt="logo" />
                </div>
                <div id="home-page">
                    <h1>Latest Games</h1>
                    <div id="latest-wrap">
                        {/* Display div: with information about every game (if any) */}

                        {latestGames.length === 0
                            ? <p className="no-articles">No games yet</p>
                            :
                            <div className="home-container">
                                {latestGames.map(game => <GameCard key={game[0]} _id={game[0]} {...game[1]} />)}
                            </div>
                        }
                    </div>
                </div>
            </section>
        </>
    )
}