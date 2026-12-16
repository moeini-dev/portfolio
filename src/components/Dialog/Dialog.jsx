'use client';

import { useEffect, useState } from "react";
import './Dialog.css';

// const handleInstall = () => {
//     console.log('Handle install works correctly');
//     if(window.diferredEvent) {
//         window.diferredEvent.prompt();
//     }
//     return;
// }




function Dialog() {

    const handleInstall = () => {
        navigator.install()
        .then((result) => {console.log('Installed successfully ', result)});
    }
    
    const [isMounted, setIsMounted] = useState(false);
    // const [windowScroll, setWindowScroll] = useState(1);
    const [windowScroll, setWindowScroll] = useState('');
    const [showDialog, setShowDialog] = useState(false);
    const [desckey, setDescKey] = useState(0); 

    
    useEffect(() => {
        // setTimeout(() => setIsMounted(true), 3000);
        // setTimeout(() => setIsMounted(false), 13000);
        setIsMounted(true);
        
        const documentHeight = document.documentElement.scrollHeight;
        const windowInnerHeight = window.innerHeight;
        let calculatedScroll = 0;
        let anotherStep = 0;
        
        function handleScroll() {
            // calculatedScroll = (1/(((window.scrollY * 10 + windowInnerHeight)/documentHeight)*10)).toFixed(2);
            // if(window.scrollY > windowInnerHeight * 1.5) {
            //     setWindowScroll(0)
            // } else {
            //     setWindowScroll(1)
            // }

            switch(true) {
                case window.scrollY >= ((windowInnerHeight * 5)):
                    setShowDialog(false);
                    break;
                case window.scrollY >= ((windowInnerHeight * 4)):
                    setWindowScroll("Desinging the essence and identity of a brand");
                    setShowDialog(true);
                    break;
                case window.scrollY >= ((windowInnerHeight * 3)):
                    setWindowScroll('Bringing design to life through Next.js & Tailwind');
                    setShowDialog(true);
                    break;
                case window.scrollY >= ((windowInnerHeight * 2)):
                    setWindowScroll('Engineering reliable Backends & APIs with Node.js');
                    setShowDialog(true);
                    break;
                case window.scrollY >= (windowInnerHeight):
                    setWindowScroll('Focused on designing efficient software architectures');
                    setShowDialog(true);
                    break;
                default:
                    setShowDialog(false);
                    break; 
                }

                // setKey(key => window.scrollY == windowInnerHeight ? key + 1 : key);
                          
                // console.log(window.scrollY % windowInnerHeight);

                // Eachtime the user scroll passes by the device's height
                
            anotherStep = Math.floor(window.scrollY / windowInnerHeight) + 1;
            setDescKey(anotherStep);

            // if(window.scrollY > windowInnerHeight * 1.5) {
            //     setWindowScroll(0)
            // } else {
            //     setWindowScroll(1)
            // }

        }

        window.addEventListener('scroll', handleScroll);
        // Clean-up
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    // if(!isMounted || windowScroll === null) return;
    return(
        // <div 
        //     className={`dialog-dialog ${windowScroll != null ? 'dialog-visible' : 'dialog-hidden'}`} 
        //     style={{
        //         opacity: !isMounted ? 0 : 1,
        //         // opacity: !isMounted ? 0 : 1,
        //         transform: !isMounted ? "translateY(-150%) translateX(-50%)" : "translateY(-50%) translateX(-50%)",
        //         transition: "opacity 2s ease, transform 2s ease"
        //     }} 
        //     >   
        <div 
            className={`dialog ${showDialog ? 'dialog-visible' : 'dialog-hidden'}`} 
            >   
            {/* <span className="dismiss-icon" onClick={() => setIsMounted(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 640 640"><path  d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"/></svg>
            </span> */}
            
            {/* <button className="dialog-content" onClick={handleInstall}>
                <span className="dialog-desc">Add this PWA to home screen</span>
                <span className="dialog-icon"onClick={() => console.log('false')}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 640 640"><path d="M112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320zM576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320zM188.7 308.7C182.5 314.9 182.5 325.1 188.7 331.3L292.7 435.3C297.3 439.9 304.2 441.2 310.1 438.8C316 436.4 320 430.5 320 424L320 352L424 352C437.3 352 448 341.3 448 328L448 312C448 298.7 437.3 288 424 288L320 288L320 216C320 209.5 316.1 203.7 310.1 201.2C304.1 198.7 297.2 200.1 292.7 204.7L188.7 308.7z"/></svg>
                </span>
            </button> */}

            <div className="skill-brief" onClick={handleInstall}>
                <div key={desckey} className="dialog-desc"><div  className="fading-desc">{windowScroll}</div></div>
            </div>
        </div>
    );
}

export default Dialog;