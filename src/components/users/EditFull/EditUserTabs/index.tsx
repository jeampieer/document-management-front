import { AuthContext } from "@/context/auth";
import { IArea, IUser, IUserDB } from "@/interfaces/users";
import { Tabs } from "antd";
import React, { useContext } from "react";
import { EditUserHeader } from "../EditUserHeader";
import { PersonalInfoTab } from "../tabs/PersonalInfoTab";
import { CorporateInfoTab } from "../tabs/CorporateInfoTab";

interface EditUserTabsProps {
    user: IUser;
    areas: IArea[];
    edit: (
        id: number,
        body: Partial<IUserDB> | FormData
    ) => Promise<
        | { status: number; editedUser: IUser; fieldsErrors?: undefined }
        | {
              status: any;
              fieldsErrors: { name: string; errors: any[] }[];
              editedUser?: undefined;
          }
    >;
    getOne: (
        filters?: {},
        page?: number | undefined
    ) => Promise<{ status: any }>;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const EditUserTabs = ({
    user,
    areas,
    edit,
    setChanges,
    getOne,
}: EditUserTabsProps) => {
    const { user: usr } = useContext(AuthContext);

    const itemsSA = [
        {
            label: "Información personal",
            key: "item-1",
            children: <PersonalInfoTab user={user} edit={edit} />,
        },
        // {
        //   label: "Información corporativa",
        //   key: "item-2",
        //   children: (
        //     <CorporateInfoTab
        //       user={user}
        //       areas={areas}
        //       companies={companies}
        //       edit={edit}
        //       setChanges={setChanges}
        //     />
        //   ),
        // },
    ];
    const itemsCONT = [
        {
            label: "Información personal",
            key: "item-1",
            children: <PersonalInfoTab user={user} edit={edit} />,
        },
    ];

    const caseUser = (type: string) => {
        switch (type) {
            case "ADMIN":
                return itemsSA;
                break;
            case "ADMIN_EMPRESA":
                return itemsSA;
                break;
            case "STAFF":
                return itemsCONT;
                break;
            default:
                return itemsCONT;
                break;
        }
    };

    return (
        <div>
            <EditUserHeader user={user} usr={usr} edit={edit} getOne={getOne} />

            <Tabs
                items={usr && usr.role ? caseUser(usr.role) : itemsCONT}
                tabPosition="top"
                tabBarStyle={{ fontWeight: 600 }}
                tabBarGutter={24}
                size="small"
                destroyInactiveTabPane
            />
        </div>
    );
};
