import './App.css'
import Box from './components/Box'
import { useTheme } from "./context/ThemeProvider"

const App = () => {
  
  const {theme, setTheme} = useTheme()

  return (
    <>
      <div className='toggle'>
            <span 
                onClick={() => setTheme(!theme)}
                style={{
                    transform: `translateX(${theme ? 100 : 0}%)`
                }}
            ></span>
        </div>
        <Box/>
        <Box/>
        <Box/>
    </>
  )
}

export default App