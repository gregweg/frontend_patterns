import { useState } from 'react'
import Counter from './components/Counter';
import UserForm from './components/UserForm';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);



  function toggleDarkMode() {
    setIsDarkMode(!isDarkMode);
  }
  

  return (
    <div className={isDarkMode ? 'dark-mode' : ''}>
      <h1 className="text-2xl font-bold">GMONEY Solutions</h1>
      <Counter />
      <UserForm />
      <div>
      </div>
    </div>
  )
}

export default App
