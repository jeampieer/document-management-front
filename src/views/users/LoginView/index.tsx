import styles from "./styles.module.css";
import Head from "next/head";
import Image from "next/image";
import { LoginComponent } from "@/components/users/LoginComponent";
import { appName } from "@/helpers/variables";
import useWindowSize from "@/hooks/utils/useWindowSize";
import logo from "../../../../public/images/logo-empresa.png";

const titlePage = `Iniciar Sesión | ${appName}`;

export const LoginView = () => {
    const { width } = useWindowSize();

    return (
        <div className={styles.loginContainer}>
            <Head>
                <title>{titlePage}</title>
            </Head>
            <div className={styles.overlay}>
                <div className={styles.logoContainer}>
                    <Image
                        src={logo}
                        alt="Empresa Logo"
                        width={200}
                        height={100}
                        className={styles.logo}
                    />
                </div>
                <div className={styles.formContainer}>
                    <div className={styles.tabs}>
                        <button className={styles.activeTab}>Login</button>
                        {/* <button>Sign Up</button> */}
                    </div>
                    <LoginComponent />
                </div>
            </div>
        </div>
    );
};
