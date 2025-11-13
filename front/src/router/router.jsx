import { createBrowserRouter } from "react-router-dom"
import Layout from "../pages/Layout/Layout"
import SignUp from "../pages/signUp/signUp"
import SignIn from "../pages/signIn/signIn"
import Board from "../pages/Board"

export const router = createBrowserRouter (
    [
        {
            path: "/signUp",
            element: <SignUp />
        },
        {
            path: "/signIn",
            element: <SignIn />
        },
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Board />
                }
            ]
        }
    ]
)