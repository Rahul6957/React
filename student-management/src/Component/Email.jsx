import { useState } from "react";

function EmailForm() {

    // 1. Initial value
    const [email, setEmail] = useState("");

    return (
        <div>
            {/* 2. User enters email */}
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            {/* 3. Display updated email */}
            <h3>{email}</h3>
        </div>
    );
}

export default EmailForm;