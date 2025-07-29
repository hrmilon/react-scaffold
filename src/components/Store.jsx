import React, { useState, useEffect, use } from 'react';
import useTestStore from './store/useTestStore';

function Store() {
  const increase = useTestStore(state => state.increaseCount);
  const count = useTestStore(state => state.count);
  const reset = useTestStore(state => state.resetCount);
  return (
    <main>
      <h1>
        Hello, <p className='text-gradient'>Welcome</p>
        {count} and Counting!
        <span className='flex gap-3 items-center justify-center'>
          <button className='bg-blue-300 rounded-sm px-2 text-md text-black' onClick={increase}>Increase</button>
          <button className='bg-red-300 rounded-sm px-2 text-md text-black' onClick={reset}>Resets</button>
        </span>
      </h1>
    </main>
  );
}




export default Store;