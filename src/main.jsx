import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import AllProducts from './Components/AllProducts/AllProducts.jsx';
import AuthProvider from './Components/AuthContext/AuthProvider.jsx';
import Register from './Components/Register/Register.jsx';
import MyBids from './Components/MyBids/MyBids.jsx';
import MyProducts from './Components/MyProducts/MyProducts.jsx';
import PrivateRouter from './Components/AuthContext/PrivateRouter.jsx';
import ProductDetails from './Components/ProductDetails/ProductDetails.jsx';

document.documentElement.setAttribute("data-theme", "light");


let router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path: "/allproducts",
                element: <AllProducts></AllProducts>
            },
            {
                path: "/register",
                element: <Register></Register>
            },
            {
                path: '/myBids',
                element: (<PrivateRouter>
                    <MyBids></MyBids>
                </PrivateRouter>)
            },
            {
                path: '/myProducts',
                element: (<PrivateRouter>
                    <MyProducts></MyProducts>
                </PrivateRouter>)
            },
            {
                path : '/productDetails/:id',
                loader:({params}) =>  fetch(`http://localhost:3000/products/${params.id}`).then(res => res.json()),
                Component: ProductDetails
            }
        ]
    },
])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>,
)
