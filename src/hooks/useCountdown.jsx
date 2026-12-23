import { useState ,useEffect } from "react";

export default function useCountdown(start) {
    const [seconds, setSeconds] = useState(start);

    useEffect(() => {
        const id = setInterval(() => {
            setSeconds(s => Math.max(s - 1, 0));
        }, 1000);
        return () => clearInterval(id);
    }, []);
    return seconds;
}