import { useRef } from "react";

function A() {

    const myInput = useRef(null);

    function handleClick() {
        myInput.current.focus();
    }

    return (
        <div>
            <input ref={myInput} placeholder="Enter Student Name" />

            <button onClick={handleClick}>
                Click Me
            </button>
        </div>
    );
}

export default A;