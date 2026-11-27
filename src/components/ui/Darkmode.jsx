import React from 'react'
import {useState} from 'react'
import {FaMoon} from 'react-icons/fa'// icons darkmode


function Darkmoode({checking,setCheck}){
    
    return(
        <div 
            className='
                flex items-center 
                w-12 h-6 pl-1 pr-1 rounded-xl
                cursor-pointer transition-all delay-75
                border-1 border-[#132238]'
            style={{
                    background:checking?'white':"#132238"
                }}
            onClick={()=>setCheck(!checking)}>
                        
                        <FaMoon  
                            className='
                                 p-1 rounded-full'
                            style={{
                                    color:checking?'white':'#132238',
                                    background:checking?'#132238':'white',
                                    transform: `translateX(${checking? '20px' : '0px'})`
                                }}
                        />
        </div>
    )
}

export default Darkmoode;