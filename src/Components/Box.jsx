const Box = ({selectedColor}) => {
  return (
    <div> 
       <div style={{ backgroundColor: selectedColor }} className="h-[400px] border-10 border-black w-[400px] rounded flex justify-center items-center text-white text-3xl">{selectedColor}</div>   
    </div>
  )
}

export default Box
