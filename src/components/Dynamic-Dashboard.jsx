function DynamicDashboard() {
    const userName = "Joe";
    const hasPremium = true;
    const currentDate = new Date().toLocaleDateString();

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

    //task counter
    function getTaskCounter() {
        const completeCounter = tasks.filter(task => task.completed).length;
        const incompleteCounter = tasks.filter(task => !task.completed).length; // do not forget the NOT operator
        return { completeCounter, incompleteCounter }; // function can only return one value, so return obj
    }

    //deconstruct obj to call taskcounter
    const { completeCounter, incompleteCounter } = getTaskCounter();

    // console.log("Complete", completeCounter);
    // console.log("incomplete", incompleteCounter);

    return (
        <div>
            {/* don't always need a function in react. you can input a variable */}
            <p>{currentDate}</p>
            <h1>{getGreeting()}</h1>
            <p>{getPremiumMessage()}</p>
            <ul>
                {tasks.map((task, index) => {
                    return ( // list items must have a unique key in react
                        <li key={index} className={task.completed ? "complete" : "incomplete"}>
                            {task.taskName} {task.completed ? "✅" : "❌"}
                        </li>
                    );
                })}
            </ul>
            <p>Tasks complete: {completeCounter}</p>
            <p>Tasks remaining: {incompleteCounter}</p>
        </div>
    )
}

export default DynamicDashboard