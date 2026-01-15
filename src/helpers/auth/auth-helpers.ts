import axios from "axios";
import Cookies from "js-cookie";
import { URL_API } from "../variables/urls";

export const TOKEN_KEY = "TOKEN";

export const setToken = (token: string) => {
    console.log("Setting token from localStorage and Cookies");
    localStorage.setItem(TOKEN_KEY, token);
    Cookies.set(TOKEN_KEY, token);
    console.log("Token setted");
};

export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

export const deleteToken = () => {
    console.log("Deleting token from localStorage and Cookies");
    localStorage.removeItem(TOKEN_KEY);
    Cookies.remove(TOKEN_KEY);
    console.log(
        "Token deleted from localStorage:",
        localStorage.getItem(TOKEN_KEY) === null
    );
    console.log(
        "Token deleted from cookies:",
        Cookies.get(TOKEN_KEY) === undefined
    );
};

export const initAxiosInterceptors = () => {
    axios.defaults.baseURL = URL_API;
    axios.defaults.headers.post["Content-Type"] = "application/json";
    axios.interceptors.request.use((config: any) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${getToken()}`;
        }
        return config;
    });
};
