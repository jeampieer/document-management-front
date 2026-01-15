import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { withAuth } from "@/utils/auth/serverSide";
import { UserView } from "@/views/users/UserView";
import { GetServerSideProps } from "next";
import React from "react";

const Users = () => {
    return (
        <div>
            <LeftSliderLayout
                title="Usuarios"
                selectedKey="users"
                submenu="management"
            >
                <UserView />
            </LeftSliderLayout>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    return withAuth(context);
};

export default Users;
