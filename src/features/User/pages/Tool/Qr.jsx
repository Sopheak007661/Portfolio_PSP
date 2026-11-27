  import React from 'react';
  import { NavLink } from 'react-router-dom';
  import {useState,useEffect} from 'react'
  import {FaGlobe} from 'react-icons/fa';
  import { FaShapes } from 'react-icons/fa';
  import { toPng, toSvg, toJpeg } from 'html-to-image';
  
  function Generation_Qr(){
      const [link,setLink] = useState('');
      const [name,setName] = useState('');
      const [qrSrc,setQrSrc] = useState('');
      const [file,setFile] = useState("");
      const [active,setActive] = useState(false);
      //don't show file logo  when not input file
      const [activeFile,setActiveFile] = useState(false);
      //download btn loading... 
      const [loadDownload,setLoadDownload] = useState(false);
      const [loadShare,setLoadShare] = useState(false);
    //type of image download
    const [type,setType] = useState("");


      function handleLink(e){
          setLink(e.target.value);
          setQrSrc("")
          setActive(false);
      }
      function handleName(e){
        setName(e.target.value);
         setActive(false);
      }
    
      function Processing(e){
          e.preventDefault();
          if(!link.trim()){
              return;
          }
          const formatedUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(link)}`;
          setQrSrc(formatedUrl);
          setActive(true);
      }
      
      function handleFile(e){
          const file=e.target.files[0];
          if(file){
            setFile(URL.createObjectURL(file));
            setActiveFile(true);
          }
          if(!file){
            setActiveFile(false)
          }
           setActive(false);
           
      }

      //handle Downloabuton active
      function handleDownload(){
        DownloadImageQr();
      }
  




function handleType(e){
    setType(e.target.value);
}


const targetId = "qrTarget";
async function DownloadImageQr() {
  const element = document.getElementById(targetId);
  if (!element) return;

  try {
    setLoadDownload(true);
    const options = {
      cacheBust: false,
      pixelRatio: 3,
      filter: (node) => {
        if (node.tagName === 'IMG') {
          const src = node.getAttribute('src');
          if (!src || src.trim() === '') return false;
          if (node.naturalWidth === 0) return false;
        }
        return true;
      },
    };

    let dataUrl;

    // 1. Select the correct renderer based on requested file type
    if (type === "svg") {
      dataUrl = await toSvg(element, options);
    } else if (type === "jpg" || type === "jpeg") {
      dataUrl = await toJpeg(element, { ...options, quality: 0.95 });
    }
   else {
      dataUrl = await toPng(element, options);
    }

    // 2. Trigger download
    const link = document.createElement('a');
    link.download = `Qr${type==="jpg"?".jpg":type==="jpeg"?".jpeg":type==="webp"?".webp":type==="svg"?".svg":".png"}`; 
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  } catch (err) {
    console.error("Download Error:", err);
    alert(`Download failed: ${err.message || err}`);
  }
  finally{
    setLoadDownload(false);
  }
}


async function Shareqr() {
  const element = document.getElementById(targetId);
  if (!element) return;

  try {
    setLoadShare(true);

    const options = {
      cacheBust: true, // Prevents CORS caching issues
      pixelRatio: 3,
      // Prevents html-to-image from failing on empty or broken images
      filter: (node) => {
        if (node.tagName === 'IMG') {
          const src = node.getAttribute('src');
          if (!src || src.trim() === '') return false;
        }
        return true;
      },
    };

    let dataUrl;
    const currentType = type || "png"; // Fallback if type state is empty

    if (currentType === "svg") {
      dataUrl = await toSvg(element, options);
    } else if (currentType === "jpg" || currentType === "jpeg") {
      dataUrl = await toJpeg(element, { ...options, quality: 0.95 });
    } else {
      dataUrl = await toPng(element, options);
    }

    // Convert DataURL to Blob via native base64 decoding (safer than fetch for data URLs)
    const arr = dataUrl.split(',');
    const mimeMatch = arr[0].match(/:(.*?);/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/png';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    const blob = new Blob([u8arr], { type: mimeType });

    const fileExt = currentType === "jpeg" ? "jpg" : currentType;
    const shareFile = new File([blob], `Qr.${fileExt}`, { type: mimeType });

    if (navigator.canShare && navigator.canShare({ files: [shareFile] })) {
      await navigator.share({
        files: [shareFile],
        title: name || 'QrCode',
      });
    } else {
      alert("Sharing files is not supported on this browser/device. Make sure you are using HTTPS on a mobile device.");
    }

  } catch (err) {
    if (err.name !== 'AbortError') { // Ignore user canceling the share sheet
      console.error("Share Error:", err);
      alert(`Share failed: ${err.message || err}`);
    }
  } finally {
    setLoadShare(false);
  }
}

      return(
          <div className=" gap-5   flex flex-col  max-h-400 space-y-6 px-5 py-5space-y-6 py-5 ">
              
                  <div>
                      <div
                              className='text-md font-bold text-[#0088FF]  p-5'>
                                  <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'> Back home</NavLink>
                          </div>
                  </div>

                 <div className='self-center flex'>
                    <video autoPlay loop  playsInline muted  className='w-20 h-20 rounded-full mr-2 md:mr-5 '>
                      <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/scan-payment-animation-gif-download-10695976.mp4" />
                    </video>
                    <h1 className=' font-bold text-xl pt-7 font-serif '>Create QR CODE</h1>
                 </div>
                  <div className='   grid grid-cols-1 md:grid-cols-2    p-2 gap-10 md:gap-50'>
                    <form onSubmit={Processing} className='flex flex-col justify-end​   gap-10 md:w-70'>
                          <input 
                              className='border text-center  rounded-2xl p-2 cursor-focus hover:scale-[1.1]  transition-all delay-40 '
                              placeholder='Enter QrCode name'
                              type="text"
                              value={name}
                              onChange={handleName}
                              />
                          <input 
                              className='border text-center rounded-2xl p-2 cursor-focus hover:scale-[1.1]  transition-all delay-40 '
                              placeholder='Enter your link'
                              type="text"
                              value={link}
                              onChange={handleLink}
                              />
                          <label className=' p-2 gap-5 cursor-pointer border   rounded-2xl border-dashed flex flex-col items-center hover:opacity-70 transition-all delay-75 hover:scale-[1.1] active:scale-[0.9]'>
                              <input 
                                  type="file"
                                  onChange={handleFile}
                                  className={`border ${active?"hidden":"hidden"}  p-5 hover:scale-[1.1]  transition-all delay-40 `}
                              />
                              <p className='relative top-2'>Upload logo</p>
                              <img src="https://i.ibb.co/1G4sJ0H9/images.webp" alt="" className='w-10 rounded-full' />
                              <img src={file} alt="" className={`${active?"h-20":"h-20 "}`}/>
                          </label>  
                                  
                          <button type='submit' className='p-2 w-50 self-center text-white bg-blue-500 text-xl font-bold rounded-xl transition-all delay-50 hover:scale-[1.1] active:scale-[0.9] hover:opacity-90 cursor-pointer'>Create</button>
                      </form>
                      <div className={` flex flex-col items-center justify-center gap-2   `}>
                             <div className={`  border border-gray-400 flex flex-col items-center justify-center px-3 md:pb-10 pb-5 md:px-10 shadow-xl shadow-black/50 ${active?"bg-white":"none"}`} id="qrTarget">
                                <b className={` font-serif ${active?"text-black ":"none"}relative text-2xl ${file?"top-10":"py-5"}`}>{name}</b>
                                <img src={active?file:"https://i.ibb.co/xqd76Sg0/initial-monogram-letter-qr-logo-design-vector-template-black-letter-qr-letter-logo-design-2-B3-HT6-M.webp"} alt="" className={`w-15 h-15  relative top-40 md:top-25 lg:top-40 sm:top-40  ${activeFile?"flex":"hidden"} bg-white`}  />
                                <img src={active?qrSrc:"https://i.ibb.co/7JPdQkfR/qr-code-icon-qr-code-scanning-icon-564974-1321.webp"} alt="qrcode" className={active?"w-60  opacity-100":"w-60  opacity-20 "} />
                                <div className='flex flex-col pt-5 text-lg items-center '>
                                    <span className='flex gap-2 justify-center font-medium'>
                                        {/* <FaGlobe/> */}
                                        {active?"":<a href={link} target='_blank' className={` ${active?"text-black ":"none"}  relative -top-1  hover:text-blue-500 hover:underline `}> {link} </a>}
                                    </span>
                                    <p className='font-light font-serif opacity-50'>{active?"":"QrCode here..."}</p>
                                </div>
                             </div>
                              <div>
                                <div className={`${active?"flex":"hidden"} font-bold py-5 justify-center`}>
                                    <label htmlFor="fileType" className='pr-2 text-xl '>choose file type : </label>
                                    <select name="file" id="fileType" className='border   px-2  hover:text-blue-500 border-gray-900 cursor-pointer w-30  ' 
                                        onChange={handleType} value={type}>
                                          <option value="png">png</option>    
                                        <option  value="jpg" >jpg</option>
                                        <option  value="jpeg" >jpeg</option>
                                        <option  value="webp" >webp</option>
                                        <option  value="svg">svg</option>
                                    </select> 
                                </div>
                                <button className={`${active?"flex":"hidden"}  p-2  justify-center w-full text-white bg-blue-500 text-xl font-bold rounded-xl transition-all delay-50 hover:scale-[1.1] active:scale-[0.9] hover:opacity-90 cursor-pointer mb-5`} onClick={handleDownload}><p>{loadDownload?"Loading...":"Download"}</p></button>
                                {/* <button className={`${active?"flex":"hidden"}  p-2  justify-center w-full text-white bg-blue-500 text-xl font-bold rounded-xl transition-all delay-50 hover:scale-[1.1] active:scale-[0.9] hover:opacity-90 cursor-pointer`} onClick={Shareqr}><p>{loadShare?"Loading...":"Share"}</p></button> */}
                            </div>
                      </div>
                      
                  </div>

                 <div>
                    <img src="https://i.ibb.co/QhnHtst/QR-code-generators.webp" alt="#photo_demo" className='max-h-100  w-full' />
                  </div>
          </div>
      )
  }

  export default Generation_Qr;











