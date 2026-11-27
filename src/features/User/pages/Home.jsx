import React from 'react'
import {Link,NavLink } from 'react-router-dom';
import {FaArrowRight} from 'react-icons/fa'
import {FaTelegram} from 'react-icons/fa'
import { FaHouseTsunami } from 'react-icons/fa6';
import { FaEnvelope } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa6';
import { useState, useEffect } from 'react';

function Home({checking,setCheck}){
    const [position, setPosition] = useState(0);
    const [showmore,setShowmore] = useState(false);
     useEffect(() => {
            const interval = setInterval(() => {
            setPosition((prev) => (prev > 200 ? -100 : prev + 2)); // Move and reset loop
            }, 16); // ~60fps

        return () => clearInterval(interval);
    }, []);

    return(
        <nav className='flex flex-col gap-5 '>
            <div
                className='text-md font-bold text-[#0088FF]  p-5'>
                    <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'>
                     Home welcome
                        </NavLink>
                        </div>
        
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10  ">
                <div className="flex-1 space-y-8">
                    <div className="space-y-10">
                        <h1 className="text-4xl md:text-6xl font-bold  text-center md:text-left flex flex-col gap-5">
                            <span style={{ width:'350px',overflow: 'hidden' }}>
                                <p  style={{ transform: `translateX(${position}px)`, whiteSpace: 'nowrap',color:'#0088FF' }}>
                                    Hello, I'm
                                </p>
                            </span>
                            <span >
                                Phy Sopheak
                            </span>
                        </h1>
                        <div className='flex justify-center md:justify-start'>
                            <p className=" space-y-1.5 max-w-md  ">
                                I am a Freelance UI/UX Designer and Developer based in Phnom Penh of Cambodia. I strives to build
                                immersive and beautiful we applications 
                                through carefully crafted code and user-centric design.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4 justify-center md:justify-start">
                        <button className="px-6 py-3 border border-blue-600  bg-[#0088FF] text-white   cursor-pointer   hover:scale-[1.1] active:scale-[0.9]  ">
                            Say Hello!
                        </button>
                        <button className="">
                           <Link to='/login' className="cursor-pointer px-6 py-3 text-white  border border-blue-600   bg-[#0088FF]  hover:scale-[1.1] active:scale-[0.9] ">Login</Link>
                        </button>
                    </div>
                    <div className="flex gap-2 pt-4 justify-center md:justify-start ">
                        {/* Dash Show data of me */}
                        <div className={`text-center ${checking?'bg-[#132238]':'bg-[#60a6e348]'} p-5`}>
                            <h1 className="text-3xl text-[#0088FF] ">1 Y.</h1>
                            <p className="text-gray-500 text-sm">Experience</p>
                        </div>
                        <div className={`text-center ${checking?'bg-[#132238]':'bg-[#60a6e348]'} p-5`}>
                            <h1 className="text-3xl text-[#0D3174] ">3</h1>
                            <p className="text-gray-500 text-sm">Experience</p>
                        </div>
                        <div className={`text-center ${checking?'bg-[#132238]':'bg-[#60a6e348]'} p-5`}>
                            <h1 className="text-3xl text-[#0B49A6]">0</h1>
                            <p className="text-gray-500 text-sm">Happy Client</p>
                        </div>
                    </div>

                </div>
                <div className="flex-1 flex justify-center">
                    <img src="https://i.ibb.co/35sm1B5J/6203891134942088357-121.gif" alt="Picture_Profile" className="w-70 h-70 md:w-96 md:h-96 rounded-full object-cover border-black/10 border-2" />
                </div>
            </div>

            <div className=" space-y-24 pt-10  ">
                <div className="space-y-6 shadow-md  ">
                    <h1 className="p-2   text-xl font-bold flex justify-center bg-gradient-to-r gap-2 from-[#0088FF] to-[#c3cdd6] w-full"><b className='text-blue-600'>Tool </b>  for everyone use</h1>
                        <div className=' grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-10  pt-10 pb-5 px-2 '>
                            
                            <Link to="/toolqrcode" className="flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ">
                                <div className='h-40 rounded-xl bg-white border border-white/10 object-fill flex items-center'>
                                    <img src="https://i.ibb.co/fPZH4hM/LV2-Q6-CVIVFDYJDHZHECPEMLAOI.jpg" alt="scaneQr" className=' rounded-xl bg-white/5 border border-white/10 object-fill'/>
                                </div>
                                <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">creat QrCode</button>
                            </Link>
                           
                            <Link to="/toolscanqrcode" className="flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ">
                                <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                    <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/qr-code-scanner-animation-gif-download-10058760.mp4"/>
                                </video>    
                                <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">scan QrCode</button>
                            </Link>
                           
                            <Link to="/toolconverter_photo_pdf" className="flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ">
                                <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                    <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/image-file-animation-gif-download-4849669.mp4"/>
                                </video>
                                <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">Picture to PDF</button>
                            </Link>
                             <Link  className="flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ">
                                <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                    <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/image-file-animation-gif-download-4849669.mp4"/>
                                </video>
                                <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">PDFF to Word</button>
                            </Link>
                            {/* Show more tool */}
                                    {/* <Link to="/toolconverter_photo_pdf" className={`${showmore?"flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ":"hidden"} `}>
                                        <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                            <source src="https://videotourl.com/videos/1789178630690-8bc39d0a-1b29-4f9d-bf3e-404174269d31.mp4"/>
                                        </video>
                                        <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">creat QrCode</button>
                                    </Link>
                                    <Link to="/toolqrcode" className={`${showmore?"flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ":"hidden"} `}>
                                        <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                            <source src="https://videotourl.com/videos/1789178630690-8bc39d0a-1b29-4f9d-bf3e-404174269d31.mp4"/>
                                        </video>
                                        <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">creat QrCode</button>
                                    </Link>
                                    <Link to="/toolqrcode" className={`${showmore?"flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ":"hidden"} `}>
                                        <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                            <source src="https://videotourl.com/videos/1789178630690-8bc39d0a-1b29-4f9d-bf3e-404174269d31.mp4"/>
                                        </video>
                                        <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">creat QrCode</button>
                                    </Link>
                                    <Link to="/toolqrcode" className={`${showmore?"flex flex-col gap-2 p-1 md:p-5 hover:rounded-2xl hover:shadow-xl active:scale-[0.9]  trasition-all delay-70 bg-black/5 md:w-50 md:h-60 w-40 h-40 hover:opacity-80  ":"hidden"} `}>
                                        <video  alt="#Tool_Converter" className="h-40 rounded-xl bg-white/5 border border-white/10 object-fill"  autoPlay playsInline muted loop>
                                            <source src="https://videotourl.com/videos/1789178630690-8bc39d0a-1b29-4f9d-bf3e-404174269d31.mp4"/>
                                        </video>
                                        <button  className="   hover:bg-white hover:text-blue-500 transition-colors text-md  font-mono font-bold active:scale-[0.9] hover:scale-[1.1] px-2   cursor-pointer ">creat QrCode</button>
                                    </Link> */}
                        </div>
                        <div className='flex justify-center w-full pb-10 '>
                            <button onClick={()=>{setShowmore((e)=>!e)}} className="p-2 underline cursor-pointer hover:underline text-lg  font-mono font-bold hover:text-blue-800 text-blue-700 active:text-xl hover:opacity-70 ">{showmore?"show less":"show more"}</button>
                        </div>
                </div>

                <div className="space-y-10 shadow-md  ">
                        <div >
                            <h1 className="p-2   text-xl font-bold flex justify-center bg-gradient-to-r gap-2 from-[#0088FF] to-[#c3cdd6] w-full">Our <b className='text-blue-600'>service</b>! Hire me now</h1>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#556471] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#0088FF] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#0088FF] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#0088FF] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#0088FF] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                             <div className="flex flex-col items-center gap-2">
                                <img src="https://i.ibb.co/YB6QjPv8/images.webp" alt="#Tool_Converter" className="w-40 h-30 rounded-xl bg-white/5 border border-white/10 object-fill" />
                                <p className=' text-center'>Website</p>
                                <button className="text-[#0088FF] font-bold  px-5 flex items-center gap-2 hover:scale-[1.1] active:scale-[0.9] cursor-pointer hover:text-blue-400">
                                    <p>See more</p>
                                    <FaArrowRight/>
                                </button>
                            </div>
                          
                        </div>
                        <div className="flex justify-center realtive ">
                            <button className="flex  justify-center gap-2 px-6 py-3 cursor-pointer hover:scale-[1.1] active:scale-[0.9] bg-blue-500 mb-5  font-semibold hover:opacity-90 transition-opacity">
                                <p>Hire me</p>
                                <FaTelegram />
                            </button>
                        </div>
                </div>

                <div className="space-y-8 shadow-md ">
                    <h1 className="p-2   text-xl font-bold flex justify-center bg-gradient-to-r gap-2 from-[#0088FF] to-[#c3cdd6] w-full">My <b className='text-blue-600'>Team</b></h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="hover:bg-black/10   p-5 flex flex-col items-center  text-center space-y-2 cursor-pointer active:scale-[0.9] ">
                            <img src="https://i.ibb.co/wrK23bZr/34f086bb-8371-455c-8f84-4cb746b00415.webp" alt="Team_picture" className="w-50 h-60 bg-white/5" />
                            <h2 className="text-lg font-semibold">Khvea</h2>
                            <p className="text-md">He is a developer in ABA Bank.</p>
                            <button className="text-blue-500 text-white bg-blue-500  hover:bg-white hover:text-blue-500 transition-colors text-md border-1 border-blue-600 active:scale-[0.9] hover:scale-[1.1] px-2 py-1 rounded-full cursor-pointer ">profile</button>
                        </div>
                      

                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 shadow-sm p-5   ">
                    <div className="space-y-8 ">
                        <div className="space-y-4">
                            <h1 className="text-3xl font-bold">Let's discuss your project</h1>
                            <p className=" text-lg font-bold">Contact us</p>
                            <div className="space-y-5 pt-2">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full  border border-[#0088FF] text-[#0088FF] text-xl">
                                        <FaHouseTsunami />
                                    </div>
                                    <div>
                                        <p className="text-sm ">Address</p>
                                         <a  href="https://maps.app.goo.gl/RK2yfW4r2gwCvMBB8"  className='text-blue-500 hover:underline'>Phnom Penh of Cambodia</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full  border border-[#0088FF] text-[#0088FF] text-xl">
                                        <FaEnvelope />
                                    </div>
                                    <div>
                                        <p className="text-sm">My Email</p>
                                         <a href="mailto:sopheakp175@gmail.com" className="text-blue-500 hover:underline">
                                            sopheakp175@gmail.com
                                        </a>
                                    </div>
                                    
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full border-[#0088FF] text-[#0088FF] border text-xl">
                                        <FaPhone/>
                                    </div>
                                    <div>
                                        <p className=" text-sm">call</p>
                                        <a href="tel:+85593683574" className="text-blue-500  hover:underline">
                                            +855 93683574
                                        </a>
                                    </div>
                                 
                                    
                                </div>
                            </div>
                        </div>
                        
                    </div>
                    <div className=" border border-white/10 rounded-2xl p-6 space-y-4 ">
                        <p className="text-xl  font-bold">
                            Email 
                        </p>
                        <form 
                            action="https://api.web3forms.com/submit" 
                            method="POST"
                            className="space-y-4" >
                                 <input type="hidden" name="access_key" value="b6e4d480-6acd-4232-b023-3df1c7b31e3f"></input>
                            <label className="block text-sm  space-y-1">
                                Name*
                                <input type="username" name="name" required className="w-full  border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                            </label>
                            <label className="block text-sm  space-y-1">
                                Email*
                                <input type="email" name="email" required className="w-full border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                            </label>
                            <label className="block text-sm  space-y-1">
                                Location* 
                                <input type="address" name="address" required className="w-full  border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                            </label>
                           <div className="grid grid-cols-2 gap-4">
                                <label className="block text-sm  space-y-1">
                                    Budget*
                                    <input type="text" name='budget'  className="w-full  border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                                </label>
                                <label className="block text-sm  space-y-1">
                                    Subject*
                                    <input type="text" name='subject' className="w-full  border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                                </label>
                           </div>
                            <label className="block text-sm  space-y-1">
                                Message* 
                                <input type="text" name='message'  className="w-full  border border-black/20 rounded-lg px-4 py-2  focus:outline-none focus:border-cyan-400" />
                            </label>
                            <button 
                                className="flex items-center gap-2 px-6 py-3 bg-[#0088FF] border border-blue-600 hover:opacity-90 transition-opacity hover:scale-[1.1] active:scale-[0.9] cursor-pointer"
                                type='submit'>
                                    Send
                                    <FaEnvelope />
                            </button>
                        </form>
                        
                    </div>

                </div>

                <div className="text-center space-y-6">
                    <h1 className="text-3xl font-bold"><b className='text-blue-600'>Technologies </b> we use </h1>
                    <div className='flex  gap-5 md:gap-1  justify-center py-10 px-5'>
                            <img src="https://img.icons8.com/?size=100&id=20909&format=png&color=000000" alt="#Html" className="md:w-16  md:h-16 w-9 h-9 rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=21278&format=png&color=000000" alt="#Css" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=tGvHBPJaKqEd&format=png&color=000000" alt="#Js" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=4PiNHtUJVbLs&format=png&color=000000" alt="#Tailwindcss" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=35989&format=png&color=228BE6" alt="#React" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                            <img src="https://img.icons8.com/?size=100&id=kg46nzoJrmTR&format=png&color=228BE6" alt="Express" className="md:w-16  md:h-16 w-9 h-9  rounded-full  " />
                            <img src="https://img.icons8.com/?size=100&id=38561&format=png&color=000000" alt="#ProgreSql" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />

                       </div>
                </div>
              
            </div>



        </nav>
    )
}
export default Home;