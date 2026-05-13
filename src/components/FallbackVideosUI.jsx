import React from 'react'

function FallbackVideosUI({error}) {
  return (
    <div className='p-3 border bg-red-300 rounded-2xl shadow-xl w-72'>
      <h2>Video SErvice unavialable r ight now</h2>
      <p>{error.message}</p>
    </div>
  )
}

export default FallbackVideosUI
