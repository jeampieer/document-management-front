import { LeftSliderLayout } from "@/layouts/LeftSliderLayout";
import { AssignTeamsView } from "@/views/users/AssignTeamsView";
import React from "react";

const AssignTeams = () => {
    return (
        <div>
            <LeftSliderLayout
                title="Asignar equipos"
                selectedKey="assignTeams"
                submenu="management"
            >
                <AssignTeamsView />
            </LeftSliderLayout>
        </div>
    );
};

export default AssignTeams;
