import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";
import BooksPage from "./pages/BooksPage";
import {useBook} from "./hooks/useBook";
import { useRead } from "./hooks/useRead";
import PasswordsPage from "./pages/PasswordsPage";
import ChronoPage from "./pages/ChronoPage";

const App = () => {
  const auth = useAuth();
  const isLoggedIn = auth.token !== null;
  const {books, error} = useBook();
  const {readenIds , handleClick} = useRead();
    
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout user={auth.user} isLoggedIn={isLoggedIn} onLogout={auth.logout} />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage onLogin={auth.login} />} />
          <Route path="register" element={<RegisterPage onRegister={auth.register} />} />
          <Route path="books" element = {<BooksPage books={books} error = {error} readenIds= {readenIds} handleClick = {handleClick}/>}/>
          <Route path="passwords" element = {<PasswordsPage token={auth.token} isLoggedIn = {isLoggedIn} user= {auth.user}/>} />
          <Route path="stopwatch" element = {<ChronoPage/>} />
          
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
