import React from 'react'
import CourseInfo from './components/CourseInfo'
import VideoLecture from './components/VideoLecture'
import ProgressTracker from './components/ProgressTracker'
import FallbackVideosUI from './components/FallbackVideosUI'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <>
    <h1> Course Dashbaord</h1>
    
    <div className='flex  flex-wrap gap-4 justify-center items-center'>
      
      <CourseInfo />
      <ErrorBoundary fallback = {FallbackVideosUI}>

            <VideoLecture />
      </ErrorBoundary>

      <ProgressTracker />
      
    </div>
    </>
  )
}

export default App
