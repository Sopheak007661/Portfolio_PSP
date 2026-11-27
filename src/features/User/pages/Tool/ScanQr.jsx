import { useState, useEffect, useMemo, useRef } from "react";
import { Html5Qrcode, Html5QrcodeScannerState } from "html5-qrcode";
import { NavLink } from "react-router-dom";
import {FaFile}  from "react-icons/fa"

const HISTORY_KEY = "qr_scan_history";
const CAMERA_READER_ID = "reader";
const FILE_READER_ID = "qr-file-reader";

// Smart parser to see what kind of data the QR contains
function parseQRContent(text) {
    const trimmed = text.trim();
    const result = {
        type: "Plain Text",
        isUrl: false,
        actionUrl: "",
        icon: "fa-file-lines",
        actions: [
            {
                label: "Copy to Clipboard",
                action: () => navigator.clipboard.writeText(text),
                icon: "fa-copy",
            },
        ],
    };

    // URL Detection
    if (/^(f|ht)tps?:\/\//i.test(trimmed)) {
        result.type = "Website Hyperlink (URL)";
        result.isUrl = true;
        result.actionUrl = trimmed;
        result.icon = "fa-globe";
        result.actions.unshift({
            label: "Open Destination Link",
            action: () => window.open(trimmed, "_blank"),
            icon: "fa-external-link",
            primary: true,
        });
    }
    // WiFi Format Detection
    else if (trimmed.startsWith("WIFI:")) {
        result.type = "Wireless Network Config (WiFi)";
        result.icon = "fa-wifi";
        const ssid = trimmed.match(/S:([^;]+)/)?.[1] || "Unknown Network";
        result.actions.unshift({
            label: `Copy WiFi Network Name: ${ssid}`,
            action: () => navigator.clipboard.writeText(ssid),
            icon: "fa-arrow-pointer",
        });
    }
    // Email Detection
    else if (trimmed.startsWith("mailto:") || trimmed.startsWith("MATMSG:")) {
        result.type = "Email Composition Format";
        result.icon = "fa-envelope";
        const email = trimmed.startsWith("mailto:")
            ? trimmed
            : trimmed.match(/TO:([^;]+)/)?.[1] || "";
        result.actions.unshift({
            label: "Send Email",
            action: () =>
                window.open(trimmed.startsWith("mailto:") ? trimmed : `mailto:${email}`),
            icon: "fa-paper-plane",
            primary: true,
        });
    }

    return result;
}

function loadHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch {
        return [];
    }
}

export default function QrScanner() {
    const [scanMethod, setScanMethod] = useState("camera"); // 'camera' | 'file'
    const [autoOpen, setAutoOpen] = useState(false);
    const [saveHistory, setSaveHistory] = useState(true);
    const [scanResult, setScanResult] = useState(null); // decoded text
    const [history, setHistory] = useState(loadHistory);
    const [cameraError, setCameraError] = useState(false);

    // Refs so the camera callback always sees the latest handler / avoids duplicate scans
    const onScanRef = useRef(null);
    const lastScanRef = useRef({ text: "", time: 0 });
    const pendingRef = useRef(Promise.resolve()); // serializes camera start/stop

    const parsed = useMemo(
        () => (scanResult !== null ? parseQRContent(scanResult) : null),
        [scanResult]
    );

    // Persist history
    useEffect(() => {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }, [history]);

    // CORE LOGIC: show result, save history, auto-open links
    function handleSuccessfulScan(text) {
        setScanResult(text);

        if (saveHistory) {
            setHistory((prev) =>
                prev.includes(text) ? prev : [text, ...prev].slice(0, 10)
            );
        }

        const info = parseQRContent(text);
        if (autoOpen && info.isUrl) {
            window.open(info.actionUrl, "_blank");
        }
    }
    onScanRef.current = handleSuccessfulScan;

    // Live camera scanning: starts when method is 'camera', stops on switch/unmount
    useEffect(() => {
        if (scanMethod !== "camera") return;

        setCameraError(false);
        const scanner = new Html5Qrcode(CAMERA_READER_ID);
        let cancelled = false;

        pendingRef.current = pendingRef.current
            .then(() => {
                if (cancelled) return;
                return scanner.start(
                    { facingMode: "environment" },
                    { fps: 10, qrbox: { width: 250, height: 250 } },
                    (decodedText) => {
                        // Camera fires every frame; ignore the same code held in view
                        const now = Date.now();
                        const last = lastScanRef.current;
                        const isRepeat =
                            decodedText === last.text && now - last.time < 3000;
                        lastScanRef.current = { text: decodedText, time: now };
                        if (!isRepeat) onScanRef.current(decodedText);
                    },
                    () => {
                        /* silently ignore per-frame decode errors */
                    }
                );
            })
            .catch((err) => {
                console.error("Camera access denied or failed", err);
                if (!cancelled) setCameraError(true);
            });

        return () => {
            cancelled = true;
            pendingRef.current = pendingRef.current
                .then(() => {
                    if (scanner.getState() === Html5QrcodeScannerState.SCANNING) {
                        return scanner.stop();
                    }
                })
                .then(() => scanner.clear())
                .catch(() => {});
        };
    }, [scanMethod]);

    // Process uploaded image files
    async function scanImageFile(file) {
        if (!file) return;
        const fileScanner = new Html5Qrcode(FILE_READER_ID);
        try {
            const decodedText = await fileScanner.scanFile(file, false);
            handleSuccessfulScan(decodedText);
        } catch (err) {
            alert("No valid QR code was detected in this image. Please try another image.");
        } finally {
            try {
                fileScanner.clear();
            } catch {
                /* nothing to clear */
            }
        }
    }

    function handleFileSelect(e) {
        scanImageFile(e.target.files[0]);
        e.target.value = ""; // allow re-selecting the same file
    }

    function handleDrop(e) {
        e.preventDefault();
        scanImageFile(e.dataTransfer.files[0]);
    }

    const methodBtnClass = (active) =>
        `py-2 px-3 text-sm font-medium rounded-lg bg-blue-500 border ${
            active
                ? "text-white border-cyan-500 active:scale-[0.9] hover:opacity-[0.8]"
                : "text-slate-800 border bg-white active:scale-[0.9] hover:opacity-[0.8]"
        }`;

    return (
        <div className="space-y-6 md:space-y-10  ">
          <div
                className='text-md font-bold text-[#0088FF]  p-5'>
                    <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'>
                     Back home
                        </NavLink>
                        </div>
            <div className='justify-center flex'>
                    <video autoPlay loop  playsInline muted  className='w-20 h-20 rounded-full mr-2 md:mr-5 '>
                      <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/qr-code-animation-gif-download-4159844.mp4" />
                    </video>
                  <h1 className=' font-bold text-xl pt-7 font-serif '>Scan QR CODE</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Scan options */}
                <div className=" p-6 rounded-2xl  shadow-md  shadow-gray-500 space-y-4">
                    <h3 className="text-lg font-semibold text-blue-500 mb-2">
                        <i className="fa-solid fa-gears mr-2"></i>Scan Options
                    </h3> 

                    <div>
                        <label className="block text-sm font-medium  mb-2">
                            Scan Method
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setScanMethod("camera")}
                                className={`${methodBtnClass(scanMethod === "camera")} cursor-pointer`}
                            >
                                <i className="fa-solid fa-video mr-1.5"></i>Live Camera
                            </button>
                            <button
                                onClick={() => setScanMethod("file")}
                                className={`${methodBtnClass(scanMethod === "file")} cursor-pointer`}
                            >
                                <i className="fa-solid fa-file-image mr-1.5"></i>Upload Image
                            </button>
                        </div>
                    </div>

                    <hr className="border-slate-700 my-2" />

                    <div className="space-y-3">
                        <label className="block text-sm font-medium ">
                            Scan Automation
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={autoOpen}
                                onChange={(e) => setAutoOpen(e.target.checked)}
                                className="w-4 h-4 text-cyan-600  border-slate-600 rounded focus:ring-cyan-500"
                            />
                            <span className="text-sm ">
                                Auto-navigate to links instantly
                            </span>
                        </label>
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={saveHistory}
                                onChange={(e) => setSaveHistory(e.target.checked)}
                                className="w-4 h-4 text-cyan-600 bg-blue-500 border-slate-600 rounded focus:ring-cyan-500"
                            />
                            <span className="text-sm ">
                                Save scan history locally
                            </span>
                        </label>
                    </div>
                </div>

                {/* Scanner area */}
                <div className="md:col-span-2  p-6 rounded-2xl shadow-sm  shadow-gray-500 flex flex-col items-center justify-center min-h-[350px]">
                    {scanMethod === "camera" && (
                        <div className="w-full max-w-md">
                            <div
                                id={CAMERA_READER_ID}
                                className="w-full overflow-hidden rounded-lg border border-slate-600 bg-black"
                            ></div>
                            {cameraError ? (
                                <p className="text-red-400 p-4 text-center text-sm">
                                    Camera error: Make sure you give permissions or try using
                                    File Upload mode.
                                </p>
                            ) : (
                                <p className="text-xs text-center mt-2">
                                    Grant camera access if prompted
                                </p>
                            )}
                        </div>
                    )}

                    {scanMethod === "file" && (
                        <div className=" pt-5 px-5  hover:opacity-85 hover:scale-[1.2] border border-dashed border-slate-500 active:scale-[0.9] hover:shadow-xl rounded-xl trasition-all delay-100 ease-out">
                            <label
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleDrop}
                                className="cursor-pointer"
                            >
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <i className="fa-solid fa-cloud-arrow-up text-4xl  mb-3"><FaFile className="opacity-[0.5]"/></i>
                                    <b className="mb-2 text-sm ">
                                        Upload drag and drop
                                    </b>
                                    <i className="text-xs text-slate-500">PNG, JPG, or WEBP</i>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    )}

                    {/* Required by Html5Qrcode.scanFile(); never shown */}
                    <div id={FILE_READER_ID} className="hidden"></div>
                </div>
            </div>

            {/* Result card */}
            {parsed && (
                <div className=" p-6 rounded-2xl border border-slate-700 shadow-xl">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold text-emerald-400">
                            <i className="fa-solid fa-circle-check mr-2"></i>Successfully
                            Decoded
                        </h3>
                        <button
                            onClick={() => setScanResult(null)}
                            className="text-slate-400 hover:text-slate-200 text-sm cursor-pointer"
                        >
                            <i className="fa-solid fa-xmark mr-1"></i>Clear
                        </button>
                    </div>

                    <div className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full mb-3 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        {parsed.type}
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 font-mono text-sm text-white break-all select-all mb-4">
                        {scanResult}
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {parsed.actions.map((act) => (
                            <button
                                key={act.label}
                                onClick={async () => {
                                    await act.action();
                                    if (act.label.includes("Copy")) {
                                        alert("Copied successfully!");
                                    }
                                }}
                                className={
                                  
                                    act.primary
                                        ? "cursor-pointer px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition shadow flex items-center"
                                        : "cursor-pointer px-4 py-2 bg-blue-500 hover:bg-slate-600 text-slate-900 text-sm font-medium rounded-lg transition flex items-center"
                                }
                            >
                                <i className={`fa-solid ${act.icon} mr-1.5`}></i> {act.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent scans */}
            <div className=" p-6 rounded-2xl  shadow-xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-md font-semibold ">
                        <i className="fa-solid fa-history mr-2"></i>Recent Scans
                    </h3>
                    <button
                        onClick={() => setHistory([])}
                        className="text-xs text-red-400 hover:underline cursor-pointer border border-red-500 px-2 py-1 rounded-xl"
                    >
                        Clear History
                    </button>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-2 text-sm text-slate-400">
                    {history.length === 0 ? (
                        <p className="text-center py-2 text-slate-600 text-xs">
                            No recent items
                        </p>
                    ) : (
                        history.map((item) => (
                            <div
                                key={item}
                                className="flex justify-between items-center p-2 rounded border border-slate-400 text-xs gap-4 "
                            >
                                <span className="truncate font-mono text-slate-300 flex-1">
                                    {item}
                                </span>
                                <button
                                    onClick={() => handleSuccessfulScan(item)}
                                    className="text-blue-700 hover:underline shrink-0 "
                                >
                                    Use
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
             <div>
                    <img src="https://i.ibb.co/HD90Q6qH/ef9a2e9d-0f3d-4bee-b2ba-7275b27dbd35.webp" alt="#photo_demo" className='max-h-100  w-full' />
              </div>
        </div>
    );
}