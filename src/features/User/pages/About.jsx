import React from 'react';
import {NavLink,Outlet } from 'react-router-dom';

const ActiveLink = ({isActive})=>({
    background:isActive?"#0088FF":"",
    color:isActive?"white":"",

    
});
function About(){


    return(
    

            <div  className='flex flex-col gap-5 '>
                 <div
                    className='text-md font-bold text-[#0088FF]  p-5'>
                        <NavLink to='/' className='border-b-1 border-[#0088FF] text-[12px]'>  Back home</NavLink>
                </div>
                <div className='flex flex-col gap-10'>
                    <div>
                        <h1 className='text-4xl md:text-6xl font-bold leading-tight text-center md:text-left '>
                            Phy Sopheak <br />
                            <span className='text-xl font-normal'>
                                Frontend Developer
                            </span>
                        </h1>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2'>

                       <div className='flex  gap-5 md:gap-1  justify-center md:justify-start'>
                            <img src="https://img.icons8.com/?size=100&id=20909&format=png&color=000000" alt="#Html" className="md:w-16  md:h-16 w-9 h-9 rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=21278&format=png&color=000000" alt="#Css" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=tGvHBPJaKqEd&format=png&color=000000" alt="#Js" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=4PiNHtUJVbLs&format=png&color=000000" alt="#Tailwindcss" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=35989&format=png&color=228BE6" alt="#React" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=kg46nzoJrmTR&format=png&color=228BE6" alt="Express" className="md:w-16  md:h-16 w-9 h-9  rounded-full  " />
                            <img src="https://img.icons8.com/?size=100&id=38561&format=png&color=000000" alt="#ProgreSql" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />

                       </div>
                       <div >
                            <div className='flex flex-row gap-1 justify-center'>
                                <a href="https://web.facebook.com/phy.sopheak.543912" target="_blank" >
                                    <img src="https://img.icons8.com/?size=100&id=118497&format=png&color=000000" alt="#facebook" className="md:w-16  md:h-16 w-12 h-12 rounded-full " />
                                </a>
                                <a href="https://t.me/pheaklove12"  target="_blank">
                                    <img src="https://img.icons8.com/?size=100&id=EWzVSK2hyV9H&format=png&color=000000" alt="#telegram" className="md:w-16  md:h-16 w-12 h-12 rounded-full " />
                                </a>
                                <a href="https://www.youtube.com/@PhySoPheak-z7x"  target="_blank">
                                    <img src="https://img.icons8.com/?size=100&id=omVNNE6wkyP7&format=png&color=000000" alt="#youtube" className="md:w-16  md:h-16 w-12 h-12 rounded-full " />
                                </a>
                                <a href="https://www.tiktok.com/@phy.sopheak14?is_from_webapp=1&sender_device=pc"  target="_blank">
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJglxWHdmZffZm7P61vw5s1gL8IklAFw6mjvIArGUfr_m7x4JAe4Blezo&s=10" alt="#ticktok" className="md:w-16  md:h-16 w-12 h-12 rounded-full " />
                                </a>
                            </div>
                            <div className='text-center'>
                                <h2>Follow me</h2>
                            </div>
                       </div>
                    </div>
                    <div className='flex justify-center md:justify-start'>
                         <NavLink to='/project' className="cursor-pointer px-6 py-3 text-white  border border-blue-600   bg-[#0088FF]  hover:scale-[1.1] active:scale-[0.9] ">
                            My project
                        </NavLink>
                    </div>
                </div>
               <div className='p-3 md:text-[15px] text-[12px] py-10'>
                     <nav className='flex flex-wrap gap-1 md:gap-2 '>
                        <NavLink
                            to="/about/" 
                            style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-normal bg-blue-400 hover:bg-black/20 active:scale-[0.9] `} 
                            > Profile
                            </NavLink>
                        <NavLink
                            to="/about/skill" 
                            style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold  hover:bg-black/20 active:scale-[0.9]hover:bg-black/20 active:scale-[0.9]  `} 
                            >Skill
                                </NavLink>
                        <NavLink 
                            to="/about/education"
                             style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold hover:bg-black/20 active:scale-[0.9] hover:bg-black/20 active:scale-[0.9]  `} 
                            >Education
                            </NavLink>
                        <NavLink 
                            to="/about/experience" 
                             style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold  hover:bg-black/20 active:scale-[0.9] hover:bg-black/20 active:scale-[0.9]  `} 
                            >Experience
                            </NavLink>
                        <NavLink to="/about/favorite"
                         style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold  hover:bg-black/20 active:scale-[0.9] `} 
                            >Favorite
                            </NavLink>
                        <NavLink to="/about/reference"
                         style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold hover:bg-black/20 active:scale-[0.9] `} 
                            >Reference
                            </NavLink>
                        <NavLink to="/about/contact"
                            style={ActiveLink}
                            className={` shadow-[0_5px_5px_gray] rounded-full px-5 py-2 text-center font-bold hover:bg-black/20 active:scale-[0.9]  `} 
                            >Contact
                            </NavLink>
                        <Outlet />
                    </nav>
               </div>
               
            </div>
    )

}



export default About;