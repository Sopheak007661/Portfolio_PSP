import React from "react";

function Profile(){
    return(
        <div className="w-full grid grid-cols-1 md:grid-cols-2   items-start   pt-5 ">
        
            <div >
                <h1 className="font-bold text-2xl flex items-end">
                    Profile 
                    <div className=" w-[50%]  border-b-2   "> </div>
                </h1>
                <div className="max-w-sm md:max-w-2xl ">
                    <p className="text-xl p-0 pt-5 md:p-5 text-justify">
                        I’m Phy Sopheak, a CS student at PSBU University with a strong focus on frontend engineering and UI/UX design. By blending my visual design skills with modern web development, 
                        I build intuitive cross-platform applications that make daily tasks easier for users.
                        Right now, I'm developing an E-Commerce system designed to help Cambodian businesses thrive in the digital economy. I'm actively seeking opportunities to contribute to innovative dev teams and grow as a software engineer.
                    </p>
                </div>
            </div>
            <div className="flex justify-center md:justify-start">
                <img src="https://i.ibb.co/35sm1B5J/6203891134942088357-121.gif" alt="#myLogo" className="rounded-full md:w-md w-60" />
            </div>

        </div>
       
    )
}

export default Profile;