
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createRoutesFromElements , createBrowserRouter , RouterProvider, Route} from "react-router-dom"
import App from './App.jsx'
import LoginPage from './LoginPage.jsx'
import MP from './MP.jsx'
import './index.css'
const router = createBrowserRouter(createRoutesFromElements(
<>
  <Route path='/' element={<App />} >
    <Route path='' element={<MP />} />
    <Route path='login' element={<LoginPage />} />
  </Route>
</>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
