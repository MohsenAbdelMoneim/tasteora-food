import { Cup } from '../assets/index.js'
import { FiAlignJustify } from "react-icons/fi";
import { useState } from 'react';
import { IoMdClose } from "react-icons/io";

const NavBar = () => {

    const [Open, setOpen] = useState(false)


    const Links = [

        { id: 1, page: "home", path: "/Home" },
        { id: 2, page: "about", path: "/About" },
        { id: 3, page: "contact", path: "/Contact" },
        { id: 4, page: "blog", path: "/Blog" },

    ]


    return (
        <div className='bg-[#EE89AD] text-white sticky top-0 z-50 shadow-md'>
            <div className="container mx-auto flex items-center justify-around py-2">



                <div className='flex items-center gap-3'>
                    <img src={Cup} alt="" className='w-10 h-10 rounded-full' />
                    <h1 className='text-2xl font-bold'>Bite House</h1>
                </div>

                <ul className='hidden lg:flex gap-10 text-lg font-semibold'>

                    {Links.map((item) => (
                        <li
                            key={item.id}
                            className="hover:text-blue-500 cursor-pointer"
                        >
                            {item.page}
                        </li>
                    ))}


                </ul>

                <div className='hidden lg:flex items-center gap-3'>
                    <button className='border border-white  hover:bg-red-500 px-4 py-2'> click</button>
                </div>



<div className="lg:hidden">

{!Open ?

(
<FiAlignJustify 
className='text-2xl cursor-pointer' onClick={() => setOpen(true)}/>
)
:
(

<IoMdClose
className='text-2xl cursor-pointer' onClick={() => setOpen(false)}
/>


)}
               





               
                </div>
            </div>


{Open && (

<div className="flex flex-col bg-black items-center  gap-2  py-1 " data-aos="zoom-in">

    <ul className='flex gap-10 text-lg font-semibold flex flex-col gap-2'>

                    {Links.map((item) => (
                        <li
                            key={item.id}
                            className="hover:text-blue-500  cursor-pointer"
                        >
                            {item.page}
                        </li>
                    ))}


                </ul>



<div className='flex items-center gap-3'>
                    <button className='border border-white  hover:bg-red-500 px-4 py-2'> click</button>
                </div>


</div>









)}


        </div>

    )
}

export default NavBar