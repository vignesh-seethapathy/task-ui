import './App.css'
import Header from './components/Header'
import TaskList from './components/TaskList'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <TaskList />
      </main>
    </div>
  )
}

export default App
