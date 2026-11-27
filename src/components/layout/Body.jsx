import React from 'react'
import {Routes,Route} from 'react-router-dom'


import Home  from '../../features/User/pages/Home';
import About  from '../../features/User/pages/About';
import Project from '../../features/User/pages/Project';
import Service  from '../../features/User/pages/Service';
import Team  from '../../features/User/pages/Team';

// Nav link about me

import Profile from '../../features/User/pages/component/Profile'
import Skill from '../../features/User/pages/component/Skill'
import Education from '../../features/User/pages/component/Education'
import Experience from '../../features/User/pages/component/Experience'
import Favorite from '../../features/User/pages/component/Favorite'
import Reference from '../../features/User/pages/component/Reference'
import Contact from '../../features/User/pages/component/Contact'



//Auth -> Login_page
import Login_Page from '../../features/Auth/pages/Login';




//Home Tool 
import Tool_qr from '../../features/User/pages/Tool/Qr';
import Tool_scanqrcode from '../../features/User/pages/Tool/ScanQr';
import Tool_convert_photo_pdf from '../../features/User/pages/Tool/Convert_photo_pdf'
import Tool_converter_pdf_word from '../../features/User/pages/Tool/convert_pdf_word'


function Boder({checking,setCheck}){
    return(
         <div className="border-b border-gray-200 px-5 flex justify-center ">     
        
                    <Routes >


                        <Route path='/' element={<Home checking={checking} setCheck={setCheck}/>} />
                        <Route  path='/toolqrcode' element={<Tool_qr/>}/>
                        <Route  path='/toolscanqrcode' element={<Tool_scanqrcode/>}/>
                        <Route  path='/toolconverter_photo_pdf' element={<Tool_convert_photo_pdf/>}/>
                        <Route  path='/toolconverter_pdf_word' element={<Tool_converter_pdf_word/>}/>


                        <Route path='/about' element={<About/>}>
                            <Route path='' element={<Profile/>} />
                            <Route path='skill' element={<Skill/>} />
                            <Route path='education' element={<Education/>} />
                            <Route path='experience' element={<Experience/>} />
                            <Route path='favorite' element={<Favorite/>} />
                            <Route path='reference' element={<Reference/>} />
                            <Route path='contact' element={<Contact/>} />
                            <Route path='project' element={<Project/>} />
                        </Route>
                        <Route path='/project' element={<Project/>}/>
                        <Route path='/service' element={<Service/>} />
                        <Route path='team' element={<Team/>}/>
                        <Route path='/login' element={<Login_Page checking={checking} setCheck={setCheck}/>}/>
                    </Routes>
                    <div>
                       
                    </div>
        </div>

    )
}
export default Boder;

