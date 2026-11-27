import { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import { NavLink } from "react-router-dom";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/jpg"];

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function getImageDimensions(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ width: img.width, height: img.height });
        img.onerror = reject;
        img.src = src;
    });
}

// jsPDF needs the real format, PNG data can't be added as 'JPEG'
function getImageFormat(dataUrl) {
    return dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
}

export default function App() {
    const [images, setImages] = useState([]); // [{ id, src, name }]
    const [pdfName, setPdfName] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const fileInputRef = useRef(null);
    const nextId = useRef(0);



    async function addFiles(fileList) {
        const files = Array.from(fileList).filter((f) => ACCEPTED_TYPES.includes(f.type));
        if (files.length === 0) return;

        // Promise.all keeps the images in the order they were selected
        const loaded = await Promise.all(
            files.map(async (file) => ({
                id: nextId.current++,
                src: await readFileAsDataURL(file),
                name: file.name,
            }))
        );
        setImages((prev) => [...prev, ...loaded]);
    }

    function handleFileChange(e) {
        addFiles(e.target.files);
        e.target.value = ""; // allow re-selecting the same file
    }

    function handleDrop(e) {
        e.preventDefault();
        setIsDragging(false);
        addFiles(e.dataTransfer.files);
    }

    const removeImage = (id) => setImages((prev) => prev.filter((img) => img.id !== id));

    async function handleConvert() {
        if (images.length === 0) return;

        setIsProcessing(true);
         setTimeout(async()=>{
            await new Promise((r) => setTimeout(r, 50)); // let the status render first

            try {
                const pdf = new jsPDF("p", "mm", "a4");
                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();

                for (let i = 0; i < images.length; i++) {
                    if (i > 0) pdf.addPage();

                    const imgData = images[i].src;
                    const imgProperties = await getImageDimensions(imgData);

                    let width = imgProperties.width;
                    let height = imgProperties.height;
                    const ratio = width / height;

                    if (width > pageWidth) {
                        width = pageWidth;
                        height = width / ratio;
                    }
                    if (height > pageHeight) {
                        height = pageHeight;
                        width = height * ratio;
                    }

                    const xOffset = (pageWidth - width) / 2;
                    const yOffset = (pageHeight - height) / 2;

                    pdf.addImage(imgData, getImageFormat(imgData), xOffset, yOffset, width, height);
                }

                // Fall back to a default name if the input is blank
                const filename = pdfName.trim() ;
                pdf.save(`${filename}.pdf`);
            } catch (err) {
                console.error("PDF conversion failed", err);
                alert("Something went wrong while creating the PDF. Please try again.");
            } finally {
                setIsProcessing(false);
            }
        },2000);
    }

    return (
        <div className=" min-h-screen  flex w-full flex-col md:px-15 p-5 md:py-10 gap-6">
             <div>
                      <div
                              className='text-md font-bold text-[#0088FF]  p-5'>
                                  <NavLink to='/' className='border-b-2  text-[12px] text-left'> Back home</NavLink>
                    </div>
            </div>
            <div className="pag gap-5 flex flex-col items-center  w-full space-y-6  pb-5">
                
                <div className=''>
                        <div className="justify-center flex flex-row">
                            <video autoPlay loop  playsInline muted  className='w-20 h-20 rounded-full mr-2 md:mr-5 '>
                                <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/pdf-animation-gif-download-11316368.mp4" />
                            </video>
                            <h1 className=' font-bold text-xl pt-7 font-serif '>Convert Picture to PDF</h1>
                        </div>
                        <p className="subtitle">
                            Convert picture to pdf tool.Supported type photo (JPG, PNG, WEBP).
                    </p>
                </div>
                <div className="container flex flex-wrap  justify-center gap-6 md:gap-20">
                    <label
                        className={`flex justify-center flex-col items-center p-5 border border-dashed rounded-xl   cursor-pointer shadow-xl px-10 py-5 shadow-gray-500 upload-area ${isDragging ? "dragging" : ""}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current.click()}
                        onKeyDown={(e) => e.key === "Enter" && fileInputRef.current.click()}
                        onDragEnter={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                        }}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                        }}
                        onDragLeave={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                        }}
                        onDrop={handleDrop}
                    >
                        <svg className="upload-icon w-20 " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 16V4m0 0L7 9m5-5l5 5" />
                            <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                        </svg>
                        <p className="text-center">
                            <strong>Click to upload</strong><br /> 
                            <p>or drag &amp;  your images here</p>
                        </p>
                        <input
                            className="hidden"
                            ref={fileInputRef}
                            type="file"
                            multiple
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleFileChange}
                        />
                    </label>

                    <div className="filename-group  flex flex-col items-center gap-6">
                        <label htmlFor="pdf-name-input" className="w-full"> <i>Enter your file name: </i></label>
                        <div className="filename-input-containerpx-5">
                            <input
                                className=" pl-2   border p-1 rounded-xl"
                                id="pdf-name-input"
                                type="text"
                                placeholder="file name"
                                value={pdfName}
                                onChange={(e) => setPdfName(e.target.value)}
                            />
                            <b className="file-ext pl-5">.pdf</b>
                        </div>

                            <div className="preview-grid flex">
                            {images.map((img, index) => (
                                <div className="preview-item" key={img.id} title={img.name}>
                                    <img src={img.src} alt={img.name} className="w-[50px] h-[50px]" />
                                    <span className="page-badge">{index + 1}</span>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeImage(img.id)}
                                        aria-label={`Remove ${img.name}`}
                                    >
                                        &times;
                                    </button>
                                </div>
                            ))}
                        </div>
                        
                        {images.length > 0 && (
                            <div className="preview-header flex gap-2">
                                <span className="font-bold opacity-[0.8]">
                                    {images.length} {images.length === 1 ? "page" : "pages"}
                                </span>
                                <button className=" cursor-pointer active:scale-[0.9]  hover:scale-[1.1] font-bold clear-btn text-red-600 underline" onClick={() => setImages([])}>
                                    Clear all
                                </button>
                            </div>
                        )}
                        <button
                                className="action-btn w-full bg-blue-500 text-white py-2 rounded-xl cursor-pointer transition delay-100 text-xl font-bold hover:opacity-[0.8] active:scale-[0.9]"
                                disabled={images.length === 0 || isProcessing}
                                onClick={handleConvert} 
                            >
                                {isProcessing ? (
                                    <>
                                        <span className="spinner" /> Processing your PDF...
                                    </>
                                ) : (
                                    "Convert to PDF"
                                )}
                        </button>
                    </div>
                    
                </div>
            </div>
              <div className="">
                    <img src="https://i.ibb.co/8LNjTmhg/Convert-photo-to-PDF.jpg" alt="#photo_demo" className='max-h-100  w-full' />
                </div>
        </div>
    );
}