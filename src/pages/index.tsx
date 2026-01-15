import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { withAuth } from "@/utils/auth/serverSide";
import { IndexView } from "@/views/general/IndexView";
import { GetServerSideProps } from "next";
import React from "react";

const Home = () => {
    return (
        <div>
            <LeftSliderLayout selectedKey="home" title="Inicio">
                <IndexView />
            </LeftSliderLayout>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    return withAuth(context);
};
export default Home;
