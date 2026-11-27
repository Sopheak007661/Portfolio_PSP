import React from 'react';
import { Link } from 'react-router-dom';

function Foot(){
    return(

        <div className="flex flex-col md:flex-row md:justify-between gap-10 p-10 font-['Kantumruy_Pro',sans-serif]">
          
           
                <div className=" flex  flex-col items-center">
                    <div className='flex items-center flex-col  '>
                        <img src="https://i.ibb.co/35sm1B5J/6203891134942088357-121.gif" alt="#mylogo" className="  w-15 h-15 object-contain bg-white p-2 rounded-full" />
                        <h1 className="text-xl font-semibold mt-2 ">Phy Sopheak</h1>
                        <p className="opacity-85 max-w-xs text-center w-full">I am a developer. In my <br />passion build real web system</p>
                    </div>
                    <h2 className="mt-5 text-sm font-normal opacity-85 pr-10 p-5">Copyright @2026 PSP DEV</h2>
                </div>

                <div className="flex  flex-col items-center ">
                    <nav className="flex flex-col gap-2.5">
                        <Link to="/" className="opacity-90 hover:opacity-100 hover:underline">Home</Link>
                        <Link to="/about" className="opacity-90 hover:opacity-100 hover:underline">About</Link>
                        <Link to="/project" className="opacity-90 hover:opacity-100 hover:underline">Project</Link>
                        <Link to="/service" className="opacity-90 hover:opacity-100 hover:underline">Service</Link>
                        <Link to="/team" className="opacity-90 hover:opacity-100 hover:underline">Team</Link>
                    </nav>
                </div>
      
            <div className="flex  flex-col items-center gap-5">
                <img src="https://i.ibb.co/JwqJKYRT/qr-code.png" alt="#myQrcode_Website" className="w-[90px] h-[90px]  rounded-lg p-1 inline-block " />
                <h2 className="text-base ">Follow me for more</h2>
                <div className="flex gap-5">
                    <a href="https://web.facebook.com/phy.sopheak.543912" target="_blank">
                        <img src="https://img.icons8.com/?size=100&id=118497&format=png&color=000000" alt="#facebook" className="w-7 h-7 bg-white rounded-full p-1" />
                    </a>
                    <a href="https://t.me/pheaklove12"  target="_blank">
                        <img src="https://img.icons8.com/?size=100&id=EWzVSK2hyV9H&format=png&color=000000" alt="#telegram" className="w-7 h-7 bg-white rounded-full p-1" />
                    </a>
                    <a href="https://www.youtube.com/@PhySoPheak-z7x"  target="_blank">
                        <img src="https://img.icons8.com/?size=100&id=omVNNE6wkyP7&format=png&color=000000" alt="#youtube" className="w-7 h-7 bg-white rounded-full p-1" />
                    </a>
                    <a href="https://www.tiktok.com/@phy.sopheak14?is_from_webapp=1&sender_device=pc"  target="_blank">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJglxWHdmZffZm7P61vw5s1gL8IklAFw6mjvIArGUfr_m7x4JAe4Blezo&s=10" alt="#ticktok" className="w-7 h-7 bg-white rounded-full p-1" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Foot;