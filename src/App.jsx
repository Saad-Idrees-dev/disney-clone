import { useState, useEffect } from 'react'
import GlobalApi from "./services/GlobalApi";
import './App.css'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    GlobalApi.getTrendingVideos()
      .then((res) => console.log(res.data.results))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <>
     <Header/>
    </>
  )
}

export default App
