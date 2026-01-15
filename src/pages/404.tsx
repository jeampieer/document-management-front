import { appName } from '@/helpers/variables';
import { Button, Result } from 'antd';
import Head from 'next/head';
import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div
            style = {{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100vh"
            }}
        >
            <Head>
                <title>{appName}</title>
            </Head>
            <Result
                status = "404"
                title = "404"
                subTitle = "Lo sentimos esta página no existe"
                extra = {<Button
                    type = "primary"
                >
                    <Link href={"/"}>Volver al inicio</Link>
                </Button>}
            />
        </div>
    )
}

export default NotFound;