import React from "react";

function Reference(){
    return(
    <div className="w-full pt-5 flex flex-col gap-8 text-inherit">
            {/* Header Section */}
            <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold whitespace-nowrap flex items-center gap-2">
                    Reference
                </h2>
                <div className="h-[2px] w-full bg-slate-300 dark:bg-slate-700 max-w-md"></div>
            </div>
            <div className="p-20 flex flex-col items-center gap-5 ">
                <img className="w-50 md:w-lg  md:h-120 h-40   rounded-full shadow-lg shadow-gray p-2 md:p-5" src="https://i.ibb.co/CpN52tnD/hire-account-manager.webp" alt="#Mentor" />
                <div className="flex flex-col items-center  text-xl gap-5">
                    <h2 className="font-bold text-2xl">My Mentor <b>...</b></h2>
                    <a href="mailto:sopheakp175@gmail.com" className="text-blue-500 hover:underline">
                        sopheakp175@gmail.com
                    </a>
                    <a href="tel:+85593683574" className="text-blue-500 hover:underline">
                        +855 93683574
                    </a>
                </div>
            </div>
           
        </div>
       
    )
}

export default Reference;