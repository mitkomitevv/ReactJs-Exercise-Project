import { useNavigate } from "react-router";

export default function GameCreate() {
    const navigate = useNavigate();

    const gameCreateHandler = async (e) => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(e.target));
        data._createdOn = Date.now();
        data.players = Number(data.players)
        
        console.log(data)
        
        let options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }

        try {
            const response = await fetch('http://localhost:3030/jsonstore/games', options);
            if (!response.ok) {
                throw new Error('Failed to create game. Please try again.');
            }
            navigate('/games')
        } catch(err) {
            alert(err.message || 'Failed to create game. Please try again.');
        }
    }

    return (
        <section id="add-page">
            <form id="add-new-game" onSubmit={gameCreateHandler}>
                <div className="container">
                    <h1>Add New Game</h1>
                    <div className="form-group-half">
                        <label htmlFor="gameName">Game Name:</label>
                        <input
                            type="text"
                            id="gameName"
                            name="title"
                            placeholder="Enter game title..."
                        />
                    </div>
                    <div className="form-group-half">
                        <label htmlFor="genre">Genre:</label>
                        <input
                            type="text"
                            id="genre"
                            name="genre"
                            placeholder="Enter game genre..."
                        />
                    </div>
                    <div className="form-group-half">
                        <label htmlFor="activePlayers">Active Players:</label>
                        <input
                            type="number"
                            id="activePlayers"
                            name="players"
                            min={0}
                            placeholder={0}
                        />
                    </div>
                    <div className="form-group-half">
                        <label htmlFor="releaseDate">Release Date:</label>
                        <input type="date" id="releaseDate" name="date" />
                    </div>
                    <div className="form-group-full">
                        <label htmlFor="imageUrl">Image URL:</label>
                        <input
                            type="text"
                            id="imageUrl"
                            name="imageUrl"
                            placeholder="Enter image URL..."
                        />
                    </div>
                    <div className="form-group-full">
                        <label htmlFor="summary">Summary:</label>
                        <textarea
                            name="summary"
                            id="summary"
                            rows={5}
                            placeholder="Write a brief summary..."
                            defaultValue={""}
                        />
                    </div>
                    <input className="btn submit" type="submit" defaultValue="ADD GAME" />
                </div>
            </form>
        </section>

    );
}