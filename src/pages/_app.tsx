import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { ConfigProvider } from "antd";
import Router from "next/router";
import { useState } from "react";
import { Loader } from "@/components/general/ui/Loader";
import { AuthProvider } from "@/context/auth";
import { initAxiosInterceptors } from "@/helpers/auth/auth-helpers";

//date time zone settings
import locale from "antd/locale/es_ES";
import dayjs from "dayjs";
import "dayjs/locale/es-mx";
dayjs.locale("es-mx");

initAxiosInterceptors();

export default function MyApp({ Component, pageProps }: AppProps) {
    const [loading, setLoading] = useState(false);
    Router.events.on("routeChangeStart", (url) => {
        setLoading(true);
    });
    Router.events.on("routeChangeComplete", (url) => {
        setLoading(false);
    });

    return (
        <AuthProvider>
            <ConfigProvider
                theme={{
                    token: {
                        colorPrimary: "#00B7DF",
                    },
                    components: {
                        Layout: { siderBg: "#2E6395", headerBg: "#2E6395" },
                        Menu: {
                            darkItemBg: "#2E6395",
                            darkSubMenuItemBg: "#224E77",
                        },
                        Table: {
                            colorPrimary: "#c73728",
                            headerBg: "#00B7DF",
                            headerColor: "white",
                        },
                        Upload: {
                            colorError: "#000",
                            colorText: "#000",
                        },
                    },
                }}
            >
                {loading && <Loader />}
                <Component {...pageProps} />
            </ConfigProvider>
        </AuthProvider>
    );
}
// DAD62C
