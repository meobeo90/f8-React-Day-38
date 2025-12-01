import { Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
const INITIAL_COUNT = 10;
function CountDown () {
    const [countDown, setCountDown] = useState(INITIAL_COUNT);
    const intervalRef = useRef(null);

    const startCountDown = () => {
        stopCountDown();
        
        intervalRef.current = setInterval(()=> {
            setCountDown(prev=> {
                if (prev <=1) {
                    stopCountDown();
                    return 0;
                }
                return prev-1;
            });
        }, 1000);
        console.log(intervalRef);
        
    };

    const stopCountDown = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }

    const handleReset = ()=> {
        setCountDown(INITIAL_COUNT);
        startCountDown();
    }

    useEffect (()=> {
       startCountDown();
       return stopCountDown;
    }, []);

    return ( 
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-slate-200 rounded-2xl">
        <div className="counter-component bg-amber-200 gap-6">
            <div className="flex justify-center items-center gap-3">
                <Timer className="size-10 mt-2 text-slate-700"/>
                <h1 className="h1-style text-slate-700">Count is {countDown}</h1>
            </div>
            <button className={`mdBtn ${countDown === 0 ? "bg-amber-700" : "bg-gray-500"} transition duration-150`} onClick={handleReset} disabled={countDown !== 0}>Reset</button>
        </div>
     </div>
    );
}

export default CountDown;