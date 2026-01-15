import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { isValidToken } from "@/utils/jwt";
import { DocumentFormatView } from "@/views/documents/DocumentFormatView";
import { Spin } from "antd";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const DocumentFormat = () => {
    const router = useRouter();
    const [id, setId] = useState<number>();

    useEffect(() => {
        if (router.query.id) {
            setId(
                parseInt(
                    Array.isArray(router.query.id)
                        ? router.query.id[0]
                        : router.query.id
                )
            );
        }
    }, [router]);

    return (
        <div>
            <LeftSliderLayout
                selectedKey="protocols"
                submenu="standard"
                title="Documento"
            >
                {id ? <DocumentFormatView id={id} /> : <Spin />}
            </LeftSliderLayout>
        </div>
    );
};

export default DocumentFormat;

// Cuando es JWT usar middleware con Cookies
export const getServerSideProps: GetServerSideProps = async ({ req }) => {
    const { TOKEN = "" } = req.cookies;
    const detinationPath = "/documents";

    try {
        const payload = await isValidToken(TOKEN);
    } catch (error) {
        return {
            redirect: {
                destination: "/login?p=" + detinationPath,
                permanent: false,
            },
        };
    }

    return {
        props: {},
    };
};
