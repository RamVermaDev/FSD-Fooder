import React from 'react'
import ContactNab from './components/navbar/ContactNav'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import OurMenu from './pages/OurMenu'
import BookTable from './pages/BookTable'
import Pages from './pages/Pages'
import BlogPages from './components/ui/BlogPages'
import Contacts from './pages/Contacts'

export default function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/menu' element={<OurMenu/>}/>
        <Route path='/booking' element ={<BookTable/>}/>
        <Route path='/pages' element ={<Pages/>}/>
        <Route path='/pages/:id' element={<BlogPages/>}/>
        <Route path='/contact' element={<Contacts/>}/>
      </Routes>
    </div>
  )
}
