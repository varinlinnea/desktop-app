import { useState } from 'react';

export function Todo() {

    const [tasks, setTasks] = useState([{id: 0, text: "klappe maggen", checked: false}]);

    return (
        <>
            <h1>Todo List</h1>
            {tasks.map(task => 
                <li key={task.id}>{task.text}</li>
            )}
        </>
    )
}