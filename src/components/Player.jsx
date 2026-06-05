import {useState} from "react";

function Player({initialName, symbol, isActive, onPlayerNameChange}) {
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        setIsEditing(pre => !pre);

        if (isEditing) {
            onPlayerNameChange(symbol, playerName);

        }
    }

    function handleNameChange(e) {
        setPlayerName(e.target.value);
    }

    return (
        <li className={isActive ? "active" : undefined}>
            <span className="player">
                 {isEditing ? <input type="text" value={playerName} onChange={(e) => handleNameChange(e)}/> :
                     <span className="plater-name">{playerName}</span>}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    )
}

export default Player;