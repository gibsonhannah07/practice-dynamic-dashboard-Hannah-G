import './App.css'


const App = () => {
  //dynamic greeting
  const userName = "Gary";
  //conditional content
  const isPremiumUser = true;
  //add current date
  const currentDate = new Date().toLocaleDateString();

  //render a task list
  const tasks = [
    { taskName: "Wash the dishes", completed: true},
    { taskName: "Walk the dog", completed: false},
    { taskName: "Finish homework", completed: false},
    { taskName: "Meal prep lunches", completed: true},
  ];

  //combine everything
  //greets user inside h1 element
  //conditional content with a boolean and different messages
  return (
    <div>
      <p>Today is {currentDate}</p>
      <h1>Hello, {userName}!</h1>
      {isPremiumUser ? (
        <p>Thanks for being a premium member with us!</p>
      ) : ( 
        <p>Upgrade to a premium membership today to unlock additional features</p>
      )}
      <ul>
        {tasks.map((task, index) => (
          <li key={index}
          style={{color: task.completed ? "green" : "red"}}
          >
            {task.completed ? "✅" : "❌"} {task.taskName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
