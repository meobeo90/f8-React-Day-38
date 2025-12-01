import "@/App.css"
import { memo, useCallback, useState } from "react"
import PropTypes from "prop-types";

const CounterA = memo (({count, onInCrease}) => {
 return (
    <div className="counter-component bg-amber-200">
        <h2 className="h2-style">
            Count A is {count}
        </h2>
            <button onClick={onInCrease} className="mdBtn bg-amber-500">
                Increase Count A
            </button>
        </div>
    )
    });
    CounterA.displayName = "CounterA";
    CounterA.propTypes = {
        count: PropTypes.number.isRequired,
        onInCrease: PropTypes.func.isRequired
    }

const CounterB = memo (({count, onInCrease}) => {
 return (
    <div className="counter-component bg-sky-200">
        <h2 className="h2-style">
            Count B is {count}
        </h2>
        <button onClick={onInCrease} className="mdBtn bg-sky-400">
            Increase Count B
        </button>
    </div>
 )
})
CounterB.displayName = "CounterB";
CounterB.propTypes = {
    count: PropTypes.number.isRequired,
    onInCrease: PropTypes.func.isRequired
}

function Counter() {

    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    const handleIncrease1 = useCallback(()=> {
        setCount1(prev=> prev + 1);
    },[]);
    const handleIncrease2 = useCallback(()=> {
        setCount2(prev=> prev + 1);
    },[]);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-slate-200 gap-6 rounded-2xl">
            <h2 className="h2-style text-slate-900 font-bold uppercase">Count1 is: {count1} || Count2 is: {count2}</h2>
            <CounterA 
            onInCrease={handleIncrease1}
            count={count1}/>
            <CounterB 
            onInCrease={handleIncrease2}
            count={count2}/>
        </div>

    )
}
export default Counter;
