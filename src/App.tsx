import './App.css'
import ToDoList from './components/ToDoList/ToDoList'
import CreateTask from './components/CreateTask/CreateTask'
import TaskContextProvider from './contexts/TaskContextProvider'

function App() {

  return (
    <div id="app">
      <TaskContextProvider>
        <div id="create-task">
          <CreateTask />
        </div>
        <ul id="to-do-list">
          <ToDoList />
        </ul>
      </TaskContextProvider>
    </div>
  )
}

export default App
