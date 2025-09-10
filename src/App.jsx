import { useState } from 'react';
import reactLogo from './assets/react.svg';
import { invoke } from '@tauri-apps/api/core';
import './App.css';

import { Routes, Route, Link } from 'react-router-dom';

import Test from './pages/szondiTest/Test.jsx';
import MainPage from './pages/MainPage.jsx';
import AboutSzondi from './pages/AboutSzondi/AboutSzondi.jsx';
import AboutAutor from './pages/AboutAutor/AboutAutor.jsx';

function App() {
  return (
    <>
      <div id="content" className="container">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/Test" element={<Test />} />
          <Route path="/AboutSzondi" element={<AboutSzondi />} />
          <Route path="/AboutAutor" element={<AboutAutor />} />
        </Routes>
      </div>

      {/* <header id="header">
        <h1>Welcome to Tauri + React</h1>
      </header> */}
    </>
  );
}

export default App;
