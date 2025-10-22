import { useState } from 'react';
import './App.css'
import Box from './Components/Box';
import Button from './Components/Button';

function App() {

  let colors = ["red", "green", "blue"];
  let [selectedColor, setSelectedColor] = useState("transparent");

  return (
    <div>
      <div className='flex justify-center items-center gap-7 h-screen flex-col'>
      <div className='flex justify-center items-center gap-7'>
         {
        colors.map((color) => {
            return <Button key={color} color={color} setSelectedColor={setSelectedColor} />
        })
       }
      </div>
       <Box selectedColor={selectedColor} />
      </div>
    </div>
  )
}

export default App
