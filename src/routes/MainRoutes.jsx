import { Route, Routes } from "react-router-dom";
import Main from "./../components/page/main/Main";
import Description from './../components/page/description/Description';
import Basket from './../components/page/basket/Basket';
import Buy from './../components/page/buy/Buy';
import Admin from './../components/page/admin/Admin';
import Register from './../components/page/register/Register';
import LogIn from './../components/page/login/LogIn';

const MainRoutes = () => {
  const routes = [
    { link: "/", element: <Main /> },
    { link: "/product/:id", element: <Description /> },
    { link: "/basket", element: <Basket /> },
    { link: "/admin", element: <Admin /> },
    { link: "/register", element: <Register /> },
    { link: "/logIn", element: <LogIn /> },
    { link: "/buy", element: <Buy /> }
  ];
  return (
    <div>
      <Routes>
        {routes.map((item, idx) => (
          <Route path={item.link} element={item.element} key={idx} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
