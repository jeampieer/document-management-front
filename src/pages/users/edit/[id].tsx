import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { withAuth } from "@/utils/auth/serverSide";
import { EditFullUserView } from "@/views/users/EditUserView";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const EditFullUser = () => {
    const router = useRouter();
    const [id, setId] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (typeof router.query.id === "string") {
            setId(parseInt(router.query.id));
        }
    }, [router]);

    return (
        <div>
            <LeftSliderLayout
                title="Editar usuario"
                selectedKey="users"
                submenu="management"
            >
                <EditFullUserView id={id} />
            </LeftSliderLayout>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    return withAuth(context);
};

export default EditFullUser;
