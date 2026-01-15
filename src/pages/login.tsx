import { isValidToken } from '@/utils/jwt';
import { LoginView } from '@/views/users/LoginView';
import { GetServerSideProps } from 'next';
import React from 'react';

const Login = () => {
    return (
        <div>
            <LoginView />
        </div>
    )
};

export default Login;

// Cuando es JWT usar middleware con Cookies
export const getServerSideProps: GetServerSideProps = async ({ req }) => {

    const { TOKEN = "" } = req.cookies;
    const detinationPath = "/";
    try {    
        const payload = await isValidToken( TOKEN );
        /* if ( payload.user_role === "EMPLOYEE" ) {
            return {
                redirect: {
                    destination: '/login?p=',
                    permanent: false,
                }
            }
        } */
        return {
            redirect: {
                destination: '/',
                permanent: false,
            }
        }
    } catch (error) {

    }

    return {
        props: {}
    }
}