import { Button, Card, Grid, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { loadChrono } from "../hooks/storage";


const ChronoPage = () => {
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const [saved, setSaved] = useState<number[]>(loadChrono());
    const [elapsed, setElapsed] = useState<number>(0);
    

    useEffect(() => {

        if(!isRunning)return;

        const id = setInterval(() =>{
            setElapsed(prev => prev + 1);
        },1000)

        return () => clearInterval(id);
    },[isRunning])

    const handleClick = () =>{
        if(isRunning){
            const newSaved = [...saved,elapsed]
            setSaved(newSaved)
            localStorage.setItem("chronoSaved", JSON.stringify(newSaved));
            setElapsed(0);
        }
        setIsRunning(prev=> !prev)
    }

    return(
        <>
        {isRunning && <Typography>{elapsed} seconde(s) écoulé</Typography>}
        <Button onClick={handleClick}>
            {!isRunning ? "Démarrer": "Arrêter"}
        </Button>
        {saved.length === 0 ? " Aucune mesure ":
        <Grid>
            {saved.map((mesure) =>(<Card>
                {mesure}
            </Card>))}
            </Grid>}
        </> 
    )
}

export default ChronoPage;