import React from 'react'
import { assets } from '../assets/assets'
import { Link } from "react-router-dom";
import {useClerk, UserButton, useUser} from '@clerk/clerk-react'

const Navbar = () => {

    const {openSignIn} = useClerk()
    const {user} = useUser()

  return (
    <div className='bg-gray-50 shadow py-2'>
        <div className='container px-4 2xl:px-20 mx-auto flex justify-between items-center'>
            <img src={assets.logo} alt="" className="w-25 sm:w-25"/>
            {
                user 
                ? <div className='flex items-center gap-3'>
                    <Link to={'/applications'}>Applied Jobs</Link>
                    <p>l</p>
                    <p className='max-sm:hidden'>Hi, {user.firstName+ " " +user.lastName}</p>
                    <UserButton />
                </div>
                : <div className='flex gap-4 max-sm:text-xs'>
                <button className='bg-red-100 px-6 sm:px-9 py-2 rounded-full'>Recruiter Login</button>
                <button onClick={e => openSignIn()} className='bg-red-500 text-white px-6 sm:px-9 py-2 rounded-full'>Login</button>
            </div>
            }
            
        </div>
    </div>
  )
}

export default Navbar
