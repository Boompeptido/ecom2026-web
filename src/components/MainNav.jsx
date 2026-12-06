//rafce
import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import useEcomStore from '../store/ecom-store'
import { ChevronDown } from 'lucide-react';


const MainNav = () => {
    //Javascript
    const carts = useEcomStore((state) => state.carts);
    const user = useEcomStore(s => s.user);
    const logout = useEcomStore(s => s.logout);
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(!isOpen)  //การเขียนแบบนี้คือ ถ้าเป็นtrue อยู่คลิ๊ก1ครั้งจะเป็นFalse  ถ้าเป็นFalseคลิ๊กอีกครั้งจะเป็นtrue
    }

    return (
        <nav className='bg-white'>
            {/* <div > */}
            <div className='mx-auto px-4'>
                <div className='flex justify-between h-16'>
                    <div className='flex items-center gap-6'>
                        <Link to={'/'}
                            className=' text-2xl font-bold'>
                            LOGO
                        </Link>

                        <NavLink
                            className={({ isActive }) =>
                                isActive
                                    ? 'bg-gray-200 px-3 py-2 rounded-md text-sm font-medium'
                                    : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200'
                            }
                            to={'/'}>
                            Home
                        </NavLink>

                        <NavLink
                            className={({ isActive }) =>
                                isActive
                                    ? 'bg-gray-200 px-3 py-2 rounded-md text-sm font-medium'
                                    : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200'
                            }
                            to={'/shop'}>
                            Shop
                        </NavLink>

                        <NavLink
                            className={({ isActive }) =>
                                isActive
                                    ? 'bg-gray-200 px-3 py-2 rounded-md text-sm font-medium'
                                    : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200'
                            }
                            to={'/cart'}>
                            Cart
                            {carts.length > 0 &&
                                (<span className='absolute top-0
                                 bg-red-500 rounded-full
                                 px-2
                                 '>{carts.length}</span>)
                            }
                        </NavLink>

                    </div>

                    {
                        user
                            ? <div className='flex items-center gap-4'>
                                <button
                                    onClick={toggleDropdown}
                                    className='flex items-center hover:bg-gray-200 px-2 py-3 rounded-md'>
                                    <img
                                        className='w-8 h-8 rounded-full'
                                        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpGd3BIZ0T8Pf1RnQYDBvUqpCn6yB2sgncZ3iCSPEUgA&s=10' />
                                    <ChevronDown />
                                </button>

                                <div>
                                    {isOpen && (
                                        <div className='absolute right-11 top-16 bg-white shadow-md z-50'>
                                            <Link to={'/user/history'}
                                                className='block px-1 py-2 hover:bg-gray-200'>
                                                History
                                            </Link>

                                            <button
                                                onClick={() => logout()}
                                                className='block px-1 py-2 hover:bg-gray-200'>
                                                Logout
                                            </button>
                                        </div>
                                    )
                                    }
                                </div>
                            </div>

                            : <div className='flex items-center gap-4'>
                                <NavLink
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'bg-gray-200 px-3 py-2 rounded-md text-sm font-medium'
                                            : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200'
                                    }
                                    to={'/registor'}>
                                    Registor
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'bg-gray-200 px-3 py-2 rounded-md text-sm font-medium'
                                            : 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200'
                                    }
                                    to={'/login'}>
                                    Login
                                </NavLink>
                            </div>

                    }



                </div>
            </div>
            {/* </div> */}
        </nav >
    )
}
export default MainNav