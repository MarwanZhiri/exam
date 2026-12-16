import { useState } from "react";
import { loadReaden } from "./storage";


export const useRead = () =>{
    const [readenIds, setReadenIds] = useState<number[]>(() => loadReaden());

    const handleClick = (id:number) =>{
        const newList = [...readenIds, id];
        setReadenIds(newList);
        localStorage.setItem("exam.readen", JSON.stringify(newList));
    }

    return {readenIds, handleClick};
}