import { useNavigate } from "react-router";
import NotFoundPage from "./NotFoundPage";

interface PasswordsPageProps{
    isLoggedIn: boolean;
}

const PasswordsPage = ({isLoggedIn} : PasswordsPageProps) =>{
    const navigate = useNavigate();


    if(!isLoggedIn){
        return(<NotFoundPage/>)
    }
    return (
        <>
    
        </>
    )
}


export default PasswordsPage;