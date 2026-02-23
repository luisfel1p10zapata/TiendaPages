//import { useState } from 'react'
//import reactLogo from '/Img/react.svg?url'
//import viteLogo from '/Img/vite.svg?url'
//import './shared/styles/index.css'
import React from 'react'

import {Header} from './features/layout/components/Header'
import {Content} from './features/layout/components/Content'
import {Footer} from './features/layout/components/Footer'
import {Props} from './features/layout/components/Props'
import {Article} from './features/layout/components/Article'
import {BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <Routes>
          <Route path='/' element={<Content/>}></Route>
          <Route path='/Props' element={<Props/>}></Route>
          <Route path='/Article' element={<Article/>} ></Route>
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  )

}

export default App
