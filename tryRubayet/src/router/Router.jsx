import { createBrowserRouter } from "react-router";
import Home from '../page/Home';
import About from '../page/About';
import Game from '../page/Game';
import MainLayout from '../layout/MainLayout';
import ErrorPage from "../page/ErrorPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "game",
        element: <Game />,
      },
    ],
    
  },
]);