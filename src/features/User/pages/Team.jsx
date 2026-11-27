import React from 'react';
import { FaGlobe} from 'react-icons/fa'
import { FaFacebook } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
function Team(){
    return(
        <div>
             <div
                    className='text-md font-bold text-[#0088FF]  p-5'>
                        <NavLink to='/'  className='border-b-2 border-[#0088FF] text-[12px]'> Back home</NavLink>
                </div>

            <div>
                <div className='border-b-2 border-gray-300 pb-10 flex flex-col gap-5 md:gap-20 md:flex-row'>
                    <img src="https://i.ibb.co/wrK23bZr/34f086bb-8371-455c-8f84-4cb746b00415.webp" alt="#TeamPhoto_Chvea" className='w-50'/>
                   <div>
                        <h1 className='font-bold text-2xl md:text-xl'>Kuv Chvea  </h1><br />
                       <p className='text-xl'> He is a developer in Phnom Penh . He have interested on build tool support people in studying working . Now he have a big project (Ecommerse Shop) .</p>
                       <br />
                       <div className='flex gap-5'>
                            <FaGlobe className='text-xl cursor-pointer active:scale-[0.9] hover:scale-[1.1]'/>
                            <FaFacebook className='text-xl cursor-pointer active:scale-[0.9]  hover:scale-[1.1]'/>
                       </div>
                   </div>
                </div>
            </div> 

            <div>
                <div className='border-b-2 border-gray-300 pb-10 flex flex-col gap-5 md:gap-20 md:flex-row pt-5'>
                   
                   <div>
                        <h1 className='font-bold text-2xl md:text-xl'>Kuv Chvea  </h1><br />
                       <p className='text-xl'> He is a developer in Phnom Penh . He have interested on build tool support people in studying working . Now he have a big project (Ecommerse Shop) .</p>
                       <br />
                       <div className='flex gap-5'>
                            <FaGlobe className='text-xl cursor-pointer active:scale-[0.9] hover:scale-[1.1]'/>
                            <FaFacebook className='text-xl cursor-pointer active:scale-[0.9]  hover:scale-[1.1]'/>
                       </div>
                   </div>
                    <img src="https://i.ibb.co/wrK23bZr/34f086bb-8371-455c-8f84-4cb746b00415.webp" alt="#TeamPhoto_Chvea" className='w-50'/>
                </div>
            </div> 

        </div>
    )
}

export default Team;