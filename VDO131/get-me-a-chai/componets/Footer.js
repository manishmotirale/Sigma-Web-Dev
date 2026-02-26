import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className='bg-blue-950 text-white flex items-center justify-center h-15 px-4'>
            <p className='text-center'>
                CopyRight &copy; Get Me a Chai {currentYear} - All rights reserved
            </p>
        </footer>
    )
}

export default Footer