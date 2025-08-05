import React from 'react'
//npm install react-router-dom@6.22.0
import {createBrowserRouter,RouterProvider,Outlet} from "react-router-dom";
import About from './components/About';
import Dashboard from './components/Dashboard';
import Hero from './components/Hero';
import Home from './components/home';
import Navbar from './components/Navbar';
import ParamComp from './components/ParamComp';
import Courses from './components/Courses';
import MockText from './components/MockText';
import Report from './components/Report';
import NotFound from './components/NotFound';
const router = createBrowserRouter([
    {
        path: "/",
        element:
        <div>
            <Navbar />
            <Home />
        </div>
    },
    {
      path: "/about",
      element:
        <div>
            <Navbar />
            <About />
      </div>
    },
    {
        path: "/hero",
        element:
        <div>
        <Navbar />
        <Hero />
    </div>
      },
      {
        path: "/dashboard",
        element:
        <div>
            <Navbar />
            <Dashboard />
        </div>,
        children:[
            {
                path:'courses',
                element:<Courses />
            },
            {
                path:'mock-text',
                element:<MockText />
            },
            {
                path:'reports',
                element:<Report />
            }
        ],
      },
      {
        path:"/student/:id",
        element:
            <div>    
                <Navbar />
                <ParamComp />
            </div>
      },
      {
        path:'*',
        element:<NotFound />
      }
  ]);
export default function App() {
  return (
       <div>     
        <RouterProvider router={router} />
        </div>
  )
}
