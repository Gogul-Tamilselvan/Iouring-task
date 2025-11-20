import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'


const Layout = () => {


  return (
    <div>
      <Navbar />

      <main className="">
        <Outlet  />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
