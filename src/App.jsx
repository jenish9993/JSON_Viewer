import { useState } from 'react'
import { JsonData } from './global/data'

function App() {
  const [ data , setData ] = useState(JSON.stringify(JsonData));
  if(data.length === 0) return null;

  
  return (
    <>
      
    </>
  )
}

export default App
