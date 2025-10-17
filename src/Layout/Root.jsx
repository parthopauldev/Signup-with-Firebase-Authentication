import React from 'react';
import Header from '../Components/Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer/Footer';

const Root = () => {
    return (
        <div  className='flex flex-col '>
            <Header />
            <div className='h-screen '>

            <Outlet />
            </div>
            <Footer/>
        </div>
    );
};

export default Root;