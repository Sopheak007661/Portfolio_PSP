import React from "react";
import { NavLink } from "react-router-dom";

function Service(){
    return(
        <div className="w-full gap-10 md:gap-15  flex flex-col pt-0 pb-10 ">
             
            <div>
                <div
                        className='text-md font-bold text-[#0088FF]  p-5'>
                            <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'> Back home</NavLink>
                    </div>
            </div>

            <div className="flex flex-col gap-5 md:gap-20  ">
                    <div className="flex flex-col gap-0 md:gap-10">
                         <h2 className="text-center font-bold text-lg md:text-2xl">Our Service </h2>
                        <div className="flex  md:items-center flex-col md:flex-row  md:justify-center gap-3 md:gap-15 text-black/70 ">
                            <div className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]">
                                <img src="https://i.ibb.co/BKdkhkDp/images.jpg" alt="#QrTool" className="flex flex-row  mb-5 "/>
                                <h3 className="font-bold text-lg md:text-xl font-sans"> Design Grphic</h3>
                            </div>
                            <div className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]">
                                <img src="https://i.ibb.co/BKdkhkDp/images.jpg" alt="#QrTool" className="flex flex-row  mb-5 "/>
                                <h3 className="font-bold text-lg md:text-xl font-sans"> Build Website App</h3>
                            </div>
                           
                        </div>
                    </div>
              
            </div>
        </div>
       
    )
}

export default Service;