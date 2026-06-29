import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../Firebase/Firebase.config';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {

    const [ user, setUser ] = useState(null);
    const [ loading, setLoading ] = useState(true);
    console.log(user)


    const googleSign = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    // create a user email and password
    // create a user email and password
    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
        
    }

    // user sign in email and password
    // user sign in email and password
    const signIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // logOut 
    // logOut 
    const LogOut = () => {
        return signOut(auth)
        setLoading(true)
    }

    useEffect(()=> {
        const unSubscribe = onAuthStateChanged(auth, (CurrentUser) => {
            setUser(CurrentUser);
            setLoading(false)
        })
        return () => {
            unSubscribe();
        }
    }, [])

    const AuthValue = {
        createUser,
        signIn,
        signOut,
        setUser,
        setLoading,
        googleSign,
        LogOut,
        user,
        loading,
    }
    return (
        <AuthContext.Provider value={AuthValue}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;