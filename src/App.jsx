import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from '../components/Home/Home'
import Navbar from '../components/Navbar/Navbar'
import './App.css'
import Layout from '../components/Layout/Layout'
import Contact from '../components/Contact/Contact'
import Portfolio from '../components/Portfolio/Portfolio'
import About from '../components/About/About'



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
