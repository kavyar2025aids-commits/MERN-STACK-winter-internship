import { useEffect, useState } from "react";

function Counter() {

    useEffect(() => {
        console.log("hi from useEffect");
        const timer = setInterval(() => {
            console.log("HELLO STUDENTS");
        }, 1000)

        return () => {
            clearInterval(timer);
            console.log("Timer stopped");
        }
    }, [])

    return (
        <>
            <h1>Timer Console</h1>
        </>
    );
}

export default Counter;