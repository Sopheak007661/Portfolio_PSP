import React from "react";
import {FaTelegram} from 'react-icons/fa'
import {FaLocationArrow} from 'react-icons/fa'
import {FaPhone} from 'react-icons/fa'
import {FaEnvelope} from 'react-icons/fa'
import { FaGlobe } from "react-icons/fa";

function Contact(){
    return(
        <div className="w-full  pt-5 flex flex-col gap-5 md:gap-10 ">
            <div >
                 <h1 className="font-bold text-2xl flex items-end">
                    Contact
                    <div className=" w-[50%]  border-b-2   "> </div>
                </h1>
            </div>
            <div className="flex  flex-col md:flex-row items-center md:items-start gap-8  md:gap-10 md:justify-between   md:py-5 md:px-30 p-5">
                <div className="flex flex-col gap-2 md:gap-5">
                    <div>
                        <div className="flex items-center gap-5 text-xl">
                            <FaLocationArrow className="text-[#0088FF]" /> 
                            <h3 className="font-semibold">Address</h3>
                        </div>
                        <a   href="https://maps.app.goo.gl/RK2yfW4r2gwCvMBB8"  className='text-lg pl-10 underline hover:font-normal hover:opacity-80 hover:text-blue-600 cursor-pointer'>Phnom Penh of Cambodia</a>
                    </div>
                    <div>
                        <div  className="flex items-center gap-5 text-xl">
                            <FaEnvelope className="text-[#0088FF]" />
                            <h3 className="font-semibold">Email</h3>
                        </div>
                        <a   href="mailto:sopheakp175@gmail.com"  className='text-lg pl-10 underline hover:font-normal hover:opacity-80 hover:text-blue-600 cursor-pointer'>sopheakp175@gmail.com</a>
                    </div>
                    <div>
                        <div  className="flex items-center gap-5 text-xl">
                            <FaTelegram className="text-[#0088FF]" />
                            <h3 className="font-semibold">Telegram</h3>
                        </div>
                        <a   href="https://t.me/pheaklove12"  className='text-lg pl-10 underline hover:font-normal hover:opacity-80 hover:text-blue-600 cursor-pointer'>@pheaklove12</a>
                    </div>
                    <div>
                        <div  className="flex items-center gap-5 text-xl">
                            <FaPhone className="text-[#0088FF]" />
                            <h3 className="font-semibold">Phone</h3>
                        </div>
                        <a   href="tel:+85593683574"  className='text-lg pl-10 underline hover:font-normal hover:opacity-80 hover:text-blue-600 cursor-pointer'>855+ 93683574</a>
                    </div>
                </div>
                <div className="flex gap-5 flex-col items-center pt-10">
                    <img src="https://i.ibb.co/ksRKgb1c/download.webp" alt=" #website" />
                    <div className="flex items-center gap-5">
                        <FaGlobe className="text-xl" />
                        <a href="https://t.me/pheaklove12"  className='text-lg  underline hover:font-normal hover:opacity-80 hover:text-blue-600 cursor-pointer'>@pheaklove12</a>
                
                    </div>
                </div>
            </div>
            <div className=" flex  justify-center">
                    <form 
                        className="max-w-xl   w-full "
                        action="https://api.web3forms.com/submit"
                        method="POST"
                        >
                        <h1 className="text-xl font-bold  text-center p-5">Send a message </h1>
                        <div className="flex flex-col gap-5 ">
                                <input type="hidden" required name="access_key" value="b6e4d480-6acd-4232-b023-3df1c7b31e3f"></input>
                                <input type="text"name="name" placeholder="Name*"  className="border border-gray-400 px-5 py-3 rounded-2xl"/>
                                <input type="email"name="email" placeholder="Email*" className="border border-gray-400 px-5 py-3 rounded-2xl" />
                                <textarea name="message" placeholder="Message*" className="border border-gray-400 px-5 py-3 rounded-2xl" />
                            
                        </div>
                        <div className="pt-5 flex justify-center w-full ">
                                <button className=" text-lg cursor-pointer bg-[#0088FF] px-5 py-2 rounded-2xl  font-bold flex  gap-2 items-center  hover:scale-[1.1] active:scale-[0.9]">
                                    <b>Send</b>
                                    <FaTelegram />
                                </button>
                        </div>
                    </form>
                </div>
        </div>
       
    )
}

export default Contact;