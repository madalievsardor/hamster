import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  const Increment = () => {
    setCount(prev => prev + 1)
  }
  return (
    <div className='max-w-[90%] container mx-auto my-10'>
      <div className='flex items-center justify-center gap-5'>
        <div className='bg-base-300 w-44 flex flex-col font-medium items-center justify-center rounded-lg p-2'>
          <p>Earn per tap</p>
          <div className='flex items-center gap-2 '>
            <img className='w-8' src="https://cdn-icons-png.flaticon.com/512/217/217853.png" alt="" />
            <p>+3</p>
          </div>
        </div>
        <div className='bg-base-300 w-44 flex flex-col items-center justify-center rounded-lg p-2 py-3 font-medium'>
          <p>Coins to level up</p>
          <div>
            <img src="" alt="" />
            <p>100K</p>
          </div>
        </div>
        <div className='bg-base-300 w-44 flex flex-col items-center justify-center rounded-lg p-2 font-medium'>
          <p>Profit per hour</p>
          <div className='flex items-center gap-2'>
            <img className='w-8' src="https://cdn-icons-png.flaticon.com/512/217/217853.png" alt="" />
            <p>0</p>
          </div>
        </div>
      </div>
      <div className='flex items-center justify-center gap-3 py-5'>
        <img className='w-24' src="https://cdn-icons-png.flaticon.com/512/217/217853.png" alt="" />
        <p className='text-5xl text-center font-bold py-10'>{count}</p>
      </div>
      <div className='w-full'>
        <div className='flex justify-between text-xl'>
          <p>Gold</p>
          <p>Level 3/9</p>
        </div>
        <progress className="progress progress-primary w-full" value="70" max="100"></progress>
      </div>
      <div className='text-center py-10'>
        <button className='transform transition duration-300 ease-in-out scale-100 active:scale-75' onClick={Increment}>
          <img src="https://diasp.pro/wp-content/uploads/2024/06/image-10.png" alt="" />
        </button>
      </div>
      <div className='flex items-center justify-between'>
        <div className='text-xl font-bold flex items-center'>
          <img className='w-12' src="https://www.pngplay.com/wp-content/uploads/6/Energy-Logo-PNG-HD-Quality.png" alt="" />
          <p>1967/2000</p>
        </div>
        <div className='text-xl font-bold flex items-center gap-3'>
          <img className='w-12' src="https://www.freeiconspng.com/thumbs/rocket-png/rocket-icon-png-21.png" alt="" />
          <p>Boost</p>
        </div>
      </div>
    </div>
  )
}

export default App