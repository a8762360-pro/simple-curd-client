import React, {  useContext } from 'react';
import { AuthContext } from './AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loading from '../Loading/Loading';

const PrivateRouter = ({children}) => {
    const {loading, user} = useContext(AuthContext);
    console.log(user)

    const location = useLocation();
    if(loading){
        return <Loading></Loading>
    }
    if(user){
        return children;
    }
    return <Navigate state={location.pathname} to="/"></Navigate>
    
};

export default PrivateRouter;