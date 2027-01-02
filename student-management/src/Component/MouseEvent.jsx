function MouseEventsExample() {

    function handleClick() {
        alert("Button clicked!");
    }

    function handleMouseEnter() {
        console.log("Mouse entered the button");
    }

    function handleMouseLeave() {
        console.log("Mouse left the button");
    }

    return (
        <div>
            <button
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                Hover and Click Me
            </button>
        </div>
    );
}