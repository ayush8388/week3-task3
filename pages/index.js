import React from 'react'
import { ToggleLeft, ToggleRight } from "@deemlol/next-icons";
import Card from '@/components/Card';
import { useTheme } from 'next-themes';

const projects = [
  {
    title: "Project One",
    description: "A cool project showcasing design.",
    image: "https://images.unsplash.com/photo-1622050756792-5b1180bbb873?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29tcHV0ZXIlMjBwcm9qZWN0fGVufDB8fDB8fHww",
  },
  {
    title: "Project Two",
    description: "Another awesome project with features.",
    image: "https://plus.unsplash.com/premium_photo-1661293879952-c5c093282801?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project Three",
    description: "This one is about responsiveness.",
    image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project Four",
    description: "Yet another dummy project card.",
    image: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project One",
    description: "A cool project showcasing design.",
    image: "https://images.unsplash.com/photo-1622050756792-5b1180bbb873?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29tcHV0ZXIlMjBwcm9qZWN0fGVufDB8fDB8fHww",
  },
  {
    title: "Project Two",
    description: "Another awesome project with features.",
    image: "https://plus.unsplash.com/premium_photo-1661293879952-c5c093282801?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project Three",
    description: "This one is about responsiveness.",
    image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project Four",
    description: "Yet another dummy project card.",
    image: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
   {
    title: "Project Three",
    description: "This one is about responsiveness.",
    image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project Four",
    description: "Yet another dummy project card.",
    image: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Project One",
    description: "A cool project showcasing design.",
    image: "https://images.unsplash.com/photo-1622050756792-5b1180bbb873?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29tcHV0ZXIlMjBwcm9qZWN0fGVufDB8fDB8fHww",
  },
    {
    title: "Project Two",
    description: "Another awesome project with features.",
    image: "https://plus.unsplash.com/premium_photo-1661293879952-c5c093282801?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2plY3R8ZW58MHx8MHx8fDA%3D",
  },
  
]


function Home() {
  const {theme, setTheme} = useTheme()

  // const handleThemeChange = () => {
  //   const currentTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
  //   document.documentElement.classList.toggle("dark");
  //   localStorage.setItem("theme", currentTheme);
  // }
  const handleThemeChange = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  }
  return (
    <div className='min-h-screen w-full flex flex-col   dark:bg-gray-900 dark:text-white p-5'>
      <nav className='flex justify-between items-center p-4'>
        <h1 className='text-4xl font-bold'>My Projects</h1>
        <button onClick={handleThemeChange} className='text-black dark:text-white px-4 py-2 rounded-md'>
          {theme === "dark" ? <ToggleLeft size={24}  /> : <ToggleRight size={24}  />}
        </button>
      </nav>
      <main className='flex flex-grow flex-wrap justify-center gap-4 p-4'>
        {projects.map(( project, index) => (
          <Card key={index} project={project} />
        ))}
      </main>
    </div>
  )
}

export default Home