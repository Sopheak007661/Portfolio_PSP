import React from "react";
import {FaGraduationCap} from 'react-icons/fa'

function Education(){
    return(
        <div className="w-full  pt-5 flex flex-col gap-5 md:gap-10 ">
            <div >
                 <h1 className="font-bold text-2xl flex items-end">
                    Education
                    <div className=" w-[50%]  border-b-2   "> </div>
                </h1>
            </div>
            <div>
                 <FaGraduationCap className="w-10 h-10" />
            </div>
            <ul className="list-disc list-inside text-lg md:text-xl  gap-5 flex flex-col">
                    <li className=''>
                        (2024-Present)  Bachelor degree Computer science at PSBU
                         <b> (Preah Sihamoniraja Buddhist University)</b> 
                         <a href="https://psbu.edu.kh/"  className="text-blue-500 underline pl-2">PSBU</a>
                    </li>
                     <li>
                        (2021-2024)   High school  at  Meanchey High school 
                        <b>(Kittiprit Bandit BunranyHunsen Meanchey​ ​ High school)</b>
                     </li>
                     <li>Primary/Secondary school  at  Tompor Primary/Secondary school 
                        <b>(Tompor Primary/Secondary school)</b>
                     </li>
            </ul>
     
        </div>
       
    )
}

export default Education