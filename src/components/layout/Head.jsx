import React,{useState} from 'react'
import { NavLink,Link } from 'react-router-dom'
import {FaBars} from 'react-icons/fa'
import {FaXmark} from 'react-icons/fa6';
import Translation from '../ui/Tran_s/Translation'

import { useTranslation } from 'react-i18next';


// translate 
const Countries = [
    "https://flagcdn.com/w80/kh.png", // Cambodia flag
    "https://flagcdn.com/w80/gb.png"  // UK/English flag
  ]

// call Darkmode
import Darkmode from '../ui/Darkmode'
import { t } from 'i18next';


// active style for navigation links header
const Active =({isActive})=>({
    color:isActive?'#0088FF':'',    
});

function Header({checking,setCheck}) {
        const [checkBar,setCheckBar] = useState(false);
        const [checkTranslate,setCheckTranslate] = useState(false);
  return (
    <Translation checkTranslate={checkTranslate} >
        <header
            className={`
                        top-0 z-10 right-0 left-0 w-full   font-['Kantumruy_Pro'] 
                        flex flex-row      justify-between   
                        py-7 px-7  bg-${checking?'[#132238]':'white mt-0'}
                         shadow-gray-500 
                         md:pl-5 md:pr-5 
                        `}>
                        <div 
                            className='
                                flex flex-col text-center 
                                md:flex md:flex-row  
                                '>
                                <img 
                                    src="https://i.ibb.co/35sm1B5J/6203891134942088357-121.gif" alt="PSP logo" 
                                    className='w-[60px] h-[50px]
                                            md:w-[80px] md:h-[70px] rounded-full p-1'/>
                                <h1 className='
                                    text-[18px] font-bold   
                                        md:text-[20px] flex items-center '>
                                          {t("Logo_name")}</h1>
                        </div>
                        <nav
                                    className={` 
                                        fixed flex flex-col justify-center gap-5 md:flex-row md:justify-center md:gap-15
                                            right-0 left-0 top-0 bottom-[40%] bg-${checking?'bg-[#132238]':'white'}
                                                p-[10px]
                                                    items-center 
                                                        shadow-[0_-0px_10px_rgba(0,0,0,0.15)] shadow-gray-400
                                                        ${checkBar?'fixed left-0 right-0 bg-[#132238]':'hidden'} 
                                                
                                                        lg:relative lg:flex md:shadow-none 

                                                    

                                                    
                                                        `}
                                    onMouseOver={()=>setCheckBar(true)}
                                    onMouseOut={()=>setCheckBar(false)}
                                    onClick={()=>setCheckBar(false)}
                                                >
                                        <NavLink to="/" style={Active} className={`hover:bg-blue-100 active:scale-[1.1] opacity-90 hover:opacity-100 hover:underline hover:text-[#0286F9] hover:underline-[#0286F9]`} >{t("Home")}</NavLink>
                                    <div>
                                            <NavLink to="/about" style={Active} className={`hover:bg-blue-100 active:scale-[1.1] opacity-90 hover:opacity-100 hover:underline hover:text-[#0286F9] hover:underline-[#0286F9]`}  >{t("About")}</NavLink>
                                        </div>
                                        <NavLink to="/project" style={Active} className={`hover:bg-blue-100 active:scale-[1.1] opacity-90 hover:opacity-100 hover:underline hover:text-[#0286F9] hover:underline-[#0286F9]`} >{t("Project")}</NavLink>
                                        <NavLink to="/service" style={Active} className={`hover:bg-blue-100 active:scale-[1.1] opacity-90 hover:opacity-100 hover:underline hover:text-[#0286F9] hover:underline-[#0286F9]`} >{t("Service")}</NavLink>
                                        <NavLink to="/team" style={Active} className={`hover:bg-blue-100 active:scale-[1.1] opacity-90 hover:opacity-100 hover:underline hover:text-[#0286F9] hover:underline-[#0286F9]`} >{t("Team")}</NavLink>

                                        <FaXmark 
                                            className='
                                                    fixed top-10 right-15 
                                                lg:hidden   font-bold 
                                                cursor-pointer hover:scale-[1.1] hover:shadow-xl
                                            '
                                            />
                        </nav>
                    <div 
                            className='
                            flex  gap-2 md:gap-5
                                '>
                            <div
                                className='
                                     items-center
                                    flex   
                                    lg:hidden
                                
                                '
                                >
                                <FaBars 

                                    className={`
                                        ${checkBar?'hidden':'flex cursor-pointer h-[25px] w-[25px] '}
                                    `}
                                    onClick={()=>setCheckBar(e=>!e)}
                                    />

                            </div>
                                
                            <div 
                                    className=' 
                                        flex flex-row items-center'>
                                        {checkBar?'' : <Darkmode setCheck={setCheck} checking={checking}/>}
                            </div>
                            <div 
                                className='
                                    cursor-pointer 
                                    flex items-center w-15 
                                    '
                                >
                                    <button onClick={()=>setCheckTranslate(e=>!e)} className='  '>
                                            <img src={checkTranslate?Countries[1]:Countries[0]} alt="#translateLogo" className='cursor-pointer rounded-2xl '  />
                                    </button>
                            </div>
                            <div
                                className='
                                    flex items-center p-1
                                '
                                >
                                <nav>
                                        <button className='
                                            bg-[#0286F9] font-bold text-white pl-2 pr-2 h-full p-2 rounded-2xl
                                            cursor-pointer
                                            '>
                                            <Link to='/login'>{t("Login")}</Link>
                                        </button>
                                    </nav>
                            </div>
                        </div>
        </header>
    </Translation>
  )
}



const styles = {
    menuList:{
            color:'blue',
    }
}


export default Header;