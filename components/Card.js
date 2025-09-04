import React from 'react'

function Card({ project }) {
  return (
     <div className='md:size-74 size-full rounded-lg shadow-md overflow-hidden bg-white dark:bg-gray-800 dark:text-white hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-gray-500 hover:scale-101'>
      <img src={project.image} alt={project.title} className='w-full h-40 object-cover' />
      <div className='p-4'>
        <h2 className='text-xl font-bold'>{project.title}</h2>
        <p className='text-gray-700 dark:text-gray-300 text-sm'>{project.description}</p>
        <a href="#" className='text-blue-500 dark:text-blue-400 text-sm '>View Project</a>
      </div>
    </div>
  )
}

export default Card