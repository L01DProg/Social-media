import { Routes, Route } from "react-router-dom"
import Login from "./assets/components/Login"
import Dashboard from "./assets/components/Dashboard"

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element = {< Login/>}/>
        <Route path="/posts" element = {<Dashboard />} />
      </Routes>
    </>
  )
}

export default App
