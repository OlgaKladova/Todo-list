import './App.css';
import { Title } from '../Title/Title';
import { Form } from '../Form/Form';
import { TaskContext, type TTask } from '../TaskContext';
import { useState } from 'react';
import { SectionWithTasks } from '../SectionWithTasks/SectionWiyhTasks';

function App() {
  const [tasks, setTasks] = useState<TTask[]>(JSON.parse(localStorage.getItem('tasks')!) || []);
  
  return (
    <TaskContext value={{ tasks, setTasks }}>
        <Title />
        <Form />
        <SectionWithTasks />
    </TaskContext>
  )
}

export default App
