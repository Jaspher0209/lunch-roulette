import { useState ,useEffect } from "react";
import useCountdown from "../hooks/useCountdown";

export default function Countdown() {
    //const [seconds, setSeconds] = useState(30);

    // setInterval(() => {
    //     setSeconds(s => Math.max(s - 1, 0));
    // }, 1000);

    // useEffect(() => {
    //     setInterval(() => {
    //         setSeconds(seconds - 1);
    //     }, 1000);
    // }, []);


    // This one got outsourced into own hook file (useCountdown())
    // useEffect(() => {
    //     const id = setInterval(() => {
    //         setSeconds(s => Math.max(s - 1, 0));
    //     }, 1000);
    //     return () => clearInterval(id);
    // }, []);

    const seconds = useCountdown(30);
    return <p> Voting closes in {seconds}s </p>
}