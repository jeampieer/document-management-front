import { NotificationsTabs } from "@/components/users/tabs/NotificationTabs";
import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { withAuth } from "@/utils/auth/serverSide";
import { GetServerSideProps } from "next";
import React from "react";

const DrivingCourses = () => {
    return (
        <div>
            <LeftSliderLayout
                title="Notificaciones"
                selectedKey="notifications"
                submenu="management"
            >
                <NotificationsTabs />
            </LeftSliderLayout>
        </div>
    );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
    return withAuth(context);
};

export default DrivingCourses;
