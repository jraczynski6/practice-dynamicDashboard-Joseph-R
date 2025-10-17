function DynamicDashboard() {
    const userName = "Joe";
    const hasPremium = true;

    //greeting
    function getGreeting() {
        return `Hello, ${userName}!`;
    }

    //premium message
    function getPremiumMessage() {
        return hasPremium ? "Thank you for being a premium member!" : "Upgrade to premium to enjoy exclusive features!";
    }

    //task array of objs
    const tasks = [ // remember to declare the variable
        { taskName: "Get out of bed", completed: true },
        { taskName: "Finish dashboard", completed: false },
        { taskName: "learn react", completed: false }
    ]

    return (
        <div>
            <h1>{getGreeting()}</h1>
            <p>{getPremiumMessage()}</p>
            <ul>
                {tasks.map((task, index) => {
                    return ( // list items must have a unique key in react
                        <li key={index}> 
                            {task.taskName} {task.completed ? "✅" : "❌"}
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}

export default DynamicDashboard