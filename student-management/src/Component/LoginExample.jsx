import { useState } from "react";

function LoginExample() {

    const [username, setUsername] = useState("");

    function handleKeyDown(
        event: React.KeyboardEvent<HTMLInputElement>
    ) {

        if (event.key === "Enter") {
            alert(`Welcome ${username}`);
        }
    }

    return (
        <div>
            <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter username"
            />
        </div>
    );
}