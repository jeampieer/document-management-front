import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { withAuth } from "@/utils/auth/serverSide";
import { TeamView } from "@/views/users/TeamView";
import { GetServerSideProps } from "next";
import React from "react";

const Teams = () => {
    return (
        <div>
            <LeftSliderLayout
                title="Equipos"
                selectedKey="teams"
                submenu="management"
            >
                <TeamView />
            </LeftSliderLayout>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    return withAuth(context);
};

export default Teams;
