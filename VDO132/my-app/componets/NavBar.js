"use client";
import React from 'react'
import { usePathname } from 'next/navigation';

const NavBar = () => {
    const pathname = usePathname();
  return (
    <div>
        <div>NavBar</div>
        <div>you are in {pathname}</div>
    </div>
  )
}

export default NavBar