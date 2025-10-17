function DynamicDashboard() {
    const userName = "Joe";
    
    function greeting() {
        return `Hello, ${userName}!`;
    }

    return (
        <div>
            <h1>{greeting()}</h1>
        </div>
    )
}

export default DynamicDashboard