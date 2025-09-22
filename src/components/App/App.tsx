import './App.css';
import { Title } from '../Title/Title';
import { Form } from '../Form/Form';
import { List } from '../List/List';
import { TaskContext, type TTask } from '../TaskContext';
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState<TTask[]>(JSON.parse(localStorage.getItem('tasks')!) || []);
  
  return (
    <TaskContext value={{ tasks, setTasks }}>
        <Title />
        <Form />
        <List />
    </TaskContext>
  )
}

export default App
