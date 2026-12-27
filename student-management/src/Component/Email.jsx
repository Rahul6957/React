import { useState } from "react";

function EmailForm() { // component
    const [email, setEmail] = useState("");//hook
    return (
        <div>
            <input
                type="email"value={email}
                onChange={(e) => setEmail(e.target.value)} />
            <button onClick={() => alert(email)}>click me</button>
            <h3>{email}</h3>
        </div>
    );
}
export default EmailForm;