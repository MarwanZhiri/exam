import { useNavigate } from "react-router";
import NotFoundPage from "./NotFoundPage";
import { Stack } from "@mui/material";

interface PasswordsPageProps{
    isLoggedIn: boolean;
}

const PasswordsPage = ({isLoggedIn} : PasswordsPageProps) =>{
    const navigate = useNavigate();


    if(!isLoggedIn)return(<NotFoundPage/>)

    return (
        <Stack component="form">

        </Stack>
        
    )
}


export default PasswordsPage;