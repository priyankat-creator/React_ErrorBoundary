import React from 'react'

const VideoLecture = () => {
    const  videoAPI = Math.random() > 0.5
    if(!videoAPI){
        throw new Error("CAnnot  fetch videos  from aPI right now")
    }
  return (
    <div className='p-3 border bg-pink-300 rounded-2xl shadow-xl w-72'>
        <h2>Video lectures s ection</h2>
        <h3>Topic: Error Boundary</h3>
      
    </div>
  )
}

export default VideoLecture
