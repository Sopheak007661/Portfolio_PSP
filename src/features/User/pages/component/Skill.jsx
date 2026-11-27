import React from "react";

function Skill(){
    return(
        <div className="w-full gap-10 md:gap-15  flex flex-col pt-5 ">
        
            <div >
                <h1 className="font-bold text-2xl flex items-end">
                    Skill 
                    <div className=" w-[50%]  border-b-2   "> </div>
                </h1>
                <div className="max-w-sm md:max-w-2xl ">
                   
                </div>
            </div>
            <div className="flex flex-col gap-5 md:gap-10">
                    <div className="">
                        <h2 className="text-center font-bold text-xl">Frontend development</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            <div className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                <div className="flex flex-row  justify-center mb-5">
                                     <img src="https://img.icons8.com/?size=100&id=20909&format=png&color=000000" alt="#Html" className="md:w-16  md:h-16 w-9 h-9 rounded-full " />
                                    <img src="https://img.icons8.com/?size=100&id=21278&format=png&color=000000" alt="#Css" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    <img src="https://img.icons8.com/?size=100&id=tGvHBPJaKqEd&format=png&color=000000" alt="#Js" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                </div>
                                <h3 className="text-center"> Languages</h3>
                            </div>
                            <div  className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                <div className="flex flex-row  justify-center mb-5">
                                    <img src="https://img.icons8.com/?size=100&id=4PiNHtUJVbLs&format=png&color=000000" alt="#Tailwindcss" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    <img src="https://img.icons8.com/?size=100&id=111063&format=png&color=228BE6" alt="#Boostrap" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                </div>
                                <h3 className="text-center">Libraries</h3>
                            </div>
                            <div  className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                <div className="flex flex-row justify-center mb-5 ">
                                     <img src="https://img.icons8.com/?size=100&id=35989&format=png&color=228BE6" alt="#React" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    <img src="https://img.icons8.com/?size=100&id=rY6agKizO9eb&format=png&color=000000" alt="#Vue js" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    
                                </div>
                                <h3 className="text-center">Frameworks</h3>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <h2 className="text-center font-bold text-xl">Backend development</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                <div className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                    <div className="flex flex-row justify-center mb-5" >
                                        <img src="https://img.icons8.com/?size=100&id=Il4tRFgeCBxW&format=png&color=000000" alt="#PHP" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                        <img src="https://img.icons8.com/?size=100&id=tGvHBPJaKqEd&format=png&color=000000" alt="#JS" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    </div>
                                    <h3 className="text-center">Languages</h3>
                                </div>
                                <div className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                    <div className="flex flex-row justify-center mb-5">
                                        <img src="https://img.icons8.com/?size=100&id=54087&format=png&color=000000" alt="#PHP" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                        <img src="https://img.icons8.com/?size=100&id=hUvxmdu7Rloj&format=png&color=000000" alt="#Laravel" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    </div>
                                    <h3 className="text-center">Libraries</h3>
                                </div>
                                <div className="p-10 shadow-md shadow(0_5px_5px_gray) rounded-xl ">
                                    <div className="flex flex-row justify-center mb-5">
                                       <img src="https://img.icons8.com/?size=100&id=hYoELNwniGhi&format=png&color=000000" alt="#Mysql" className="md:w-16  md:h-16 w-9 h-9  rounded-full " />
                                    </div>
                                    <h3 className="text-center">Data base</h3>
                                </div>
                            </div>
                    </div>
                
                </div>

        </div>
       
    )
}

export default Skill;