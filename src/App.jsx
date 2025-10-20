import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from '../conponts/Home/Home'
import Navbar from '../conponts/Navbar/Navbar'
import './App.css'
import Layout from '../conponts/Layout/Layout'
import Contact from '../conponts/Contact/Contact'
import Portfolio from '../conponts/Portfoilo/Portfolio'
import About from '../conponts/About/About'



function App() {
  const route = createBrowserRouter([
    {
      path: '', element: <Layout /> ,children: [
        { index: 'true', element: <Home /> },
        {path:'Contact',element:<Contact/>},
        {path:'Portfolio',element:<Portfolio/>},
        {path:'About',element:<About/>}
        
    ]}
  ])


  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
