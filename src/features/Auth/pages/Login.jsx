import React from 'react';
import {useState } from 'react';
import {FaGoogle} from 'react-icons/fa'
import { NavLink } from 'react-router-dom';


function Login_Page({checking,setCheck}){

    const [checklog,setChecklog] = useState('login');
    function handle(e){
        setChecklog(e=>!e);
    }
    return(
        
        <div 
            className=' pb-20  '
                >
                 
                    <div
                        className='text-md font-bold text-[#0088FF]  p-5'>
                            <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'> Back home</NavLink>
                        </div>
           
           
           {/* login form */}
                <div className={`flex justify-center bg-${checking?'black/10':'black/20'} md:justify-between p-5 rounded-2xl`}>
                    <div
                        className='
                        flex flex-col items-center pt-10 gap-5 
                            '
                            >
                        <div className='flex flex-col items-center'>
                            <h1 
                                className='
                                text-4xl font-bold text-[#0088FF] font-mono
                                '>
                                   {checklog?'Sign up ' : 'Login'}</h1>
                            <h3 
                                className='text-gray-700 '
                                >wellcome {checklog?" back ":" "} to my service</h3>
                        </div>
                        <form action="#login/signin" 
                            className='flex flex-col gap-5'
                                >
                            <label style={Style.label }>
                                Username
                                <input style={Style.input } type="text" />
                            </label>
                            <label style={Style.label }>
                                Email/Address
                                <input style={Style.input}  type="email" />
                            </label>
                            <label style={Style.label } >
                                Password
                                <input style={Style.input} type="password" />
                            </label>
                            {checklog?
                                    <div></div>
                                    :
                                <>
                                <label  style= {Style.label }>
                                        Confirm Password
                                        <input style={Style.input} type="password" />
                                    </label>
                                <p> You can Login with google</p>
                                <label  className='justify-center gap-5 items-center flex-row font-bold  flex flex-col cursor-pointer border-1 border-gray-500 text-black bg-amber-100  p-3 rounded-md ' >
                                        
                                        <FaGoogle  className='cursor-pointer'/>
                                        <input type="button" value='google' className=' cursor-pointer ' />
                                       
                                    </label>
                                </> 
                            }
                             <button style={Style.submit} >{checklog?"Sign up":"Login"}</button>
                                <label style={Style.label }>
                                    <input style={Style.checkbox} type="checkbox" />
                                    { checklog?'Remember me':'Save me'}
                                 </label>
                            <p style={Style.p } 
                                onClick={handle}
                                >{checklog?'If you have never been login before.You can ':'Do you have account ready ?'} <a style={Style.a } href="#sign up">{checklog?'Login':'Sign up'}</a></p>
                           
                        </form>
                    </div>
                     <div>
                        <img className=' hidden md:flex'
                             src='https://i.ibb.co/zTvjcT07/Login-pic.webp' alt="#pictureLogin" />
                    </div>
                </div>
               
        </div>
    )
}



const Style={
    label:{
        padding:'5px',
    },
    input:{
        width:'100%',
        padding:'10px',
        border:'1px solid #0088FF'
    },
    submit:{
        background:"#0088FF",
        padding:'10px 10px',
        width:'50%',
        cursor:'pointer',
        
    },
    checkbox:{
        padding:'5px',
        fontSize:'100px',
        backgroundColor:'white',
        color:'white',
        width:'50px',
        height:'20px' , 
    },
    p:{
        fontWeight:'bold',
        paddingLeft:'20px',
    },
    a:{
        color:'#0088FF',
        borderBottom:'1px solid #0088FF',
    }
    
}
export default Login_Page;