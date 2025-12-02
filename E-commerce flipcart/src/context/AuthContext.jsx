import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem('token') || null);

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Token ${token}`;
        } else {
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    useEffect(() => {
        if (user) localStorage.setItem('user', JSON.stringify(user));
        else localStorage.removeItem('user');
    }, [user]);

    const login = async ({ username, password }) => {
        try {
            const resp = await axios.post('http://localhost:8000/api/auth/login/', { username, password });
            const { token: tkn, user: u } = resp.data;
            setToken(tkn);
            setUser(u);
            return { ok: true };
        } catch (err) {
            console.error('Login failed', err.response?.data || err.message);
            return { ok: false, error: err.response?.data || err.message };
        }
    };

    const register = async ({ username, email, password }) => {
        try {
            const resp = await axios.post('http://localhost:8000/api/auth/register/', { username, email, password });
            const { token: tkn, user: u } = resp.data;
            setToken(tkn);
            setUser(u);
            return { ok: true };
        } catch (err) {
            console.error('Register failed', err.response?.data || err.message);
            return { ok: false, error: err.response?.data || err.message };
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};
