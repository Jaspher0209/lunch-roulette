import { useState, useEffect } from "react";
import useCountdown from "../hooks/useCountdown";
import { LinearProgress } from "@mui/material";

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
    
    return <LinearProgress variant="determinate" value={seconds} aria-label="Export data"/>
}