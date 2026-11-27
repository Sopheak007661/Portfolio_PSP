import React from "react";

function Experience(){
    return(
        <div className="w-full gap-10 md:gap-15  flex flex-col pt-10 pb-10 ">
             <div >
                <h1 className="font-bold text-2xl flex items-end">
                    Experience
                    <div className=" w-[50%]  border-b-2   "> </div>
                </h1>
                <div className="max-w-sm md:max-w-2xl ">
                   
                </div>
            </div>
            <div className="flex flex-col gap-5 md:gap-20  ">
                    <div className="flex flex-col gap-0 md:gap-10">
                         <h2 className="text-center font-bold text-lg md:text-2xl">Service-Watiter </h2>
                        <div className="flex  md:items-center flex-col md:flex-row  md:justify-center gap-3 md:gap-15  ">
                            <div className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]">
                                <img src="https://i.ibb.co/VWQ0yWz0/images.webp" alt="#QrTool" className="flex flex-row  mb-5 "/>
                                <h3 className="font-bold text-lg md:text-xl font-sans"> Resturant (Sakura Buffet) : 1Y</h3>
                            </div>
                            <div className="p-5 shadow-md shadow(0_5px_5px_gray) rounded-xl  hover:opacity-[0.9]  cursor-pointer hover:bg-black/5 active:scale-[1.1]">
                                <img src="https://i.ibb.co/Rd0t2KK/images.webp" alt="#QrTool" className="flex flex-row  mb-5 "/>
                                <h3 className="font-bold text-lg md:text-xl font-sans"> Resturant (Onya-sai) : 1Y</h3>
                            </div>
                           
                        </div>
                    </div>



            </div>
        </div>
       
    )
}

export default Experience;