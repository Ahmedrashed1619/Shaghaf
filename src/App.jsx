
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './componants/Layout/Layout';
import About from './pages/About/About';
import Home from './pages/Home/Home';
import Gallery from './pages/Gallery/Gallery';
import Contact from './pages/Contact/Contact';
import Notfound from './pages/Notfound/Notfound';
import Terms from './pages/Terms/Terms';


export default function App() {

    let routers = createBrowserRouter([
      { path: '/' , element: <Layout /> , children: [
        { index: true , element: <Home /> },
        { path: 'home' , element: <Home /> },
        { path: 'about' , element: <About /> },
        { path: 'gallery' , element: <Gallery /> },
        { path: 'contact' , element: <Contact /> },
        { path: 'terms-conditions' , element: <Terms /> },
        { path: '*' , element: <Notfound /> }
      ]}
    ])

  return (
    <>
      <RouterProvider router={routers} />
    </>
  )
}

