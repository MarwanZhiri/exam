
import { Alert, Button, Card, CardActions, CardContent, Grid, Typography } from "@mui/material";
import type { Book } from "../models/book";
import { useState } from "react";

interface BooksPageProps{
    books : Book[];
    error : unknown;
    readenIds: number[];
    handleClick: (id:number) => void;
}

const BooksPage = ({books, error, readenIds, handleClick} :BooksPageProps) =>{

    const [filtre, setFiltre] = useState<boolean>(false);

    const filteredBooks = books.filter((book)=> {
            if(filtre) return !readenIds.includes(book.id);

            return true;
        }
    )
    
    if(error){
        return (<Alert>
            
        </Alert>);
    }
    return(
        <>  
            <Typography>Afficher uniquement les livres non lus</Typography>
            <input type = "checkbox"
                checked = {filtre}
                onChange= { () => {setFiltre((prev) => !prev)}}
            />
            {filteredBooks.length === 0 ? <Typography> Tous les livres ont été lus</Typography>:
            <Grid>
                {filteredBooks.map((book) => (
                    <Card key= {book.id}>
                        <CardContent>
                            <Typography>{book.title} </Typography>
                            <Typography>{book.author} </Typography>
                            <Typography>{book.year} </Typography>   
                        </CardContent>
                        <CardActions>
                            {!readenIds.includes(book.id) ? <Button onClick={() => handleClick(book.id)}>Lu</Button>: <Typography>déjà lu</Typography>}
                        </CardActions>
                    </Card>
                ))}
            </Grid>
            }
            
        </>
        
        
        
    );
}


export default BooksPage;