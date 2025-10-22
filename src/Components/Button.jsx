
const Button = ({color, setSelectedColor}) => {

    function handleColor(){
        setSelectedColor(color) 
   } 

  return (
    <div>
       <button onClick={handleColor} className="p-3 w-[100px] text-2xl rounded-lg text-white cursor-pointer" style={{ backgroundColor: color }}>{color}</button>            
   </div>
  )
}

export default Button
