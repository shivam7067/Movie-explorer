import React from 'react';
import Navbar from './Componenets/Navbar';
import MovieDetails from './Pages/MovieDetails';
import Home from './Pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css'

function App() {
 return( 
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  </Router>
 )
}

export default App
