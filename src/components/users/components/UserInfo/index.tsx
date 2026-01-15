import { Button } from "antd";
import React, { useEffect } from "react";
import styles from "./styles.module.css";
import { EditOutlined } from "@ant-design/icons";
import Image from "next/image";
import { IUser } from "@/interfaces/users";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import dayjs from "dayjs";
import { useAxiosStandards } from "@/hooks/standard/useAxiosStandards";

interface Props {
    user: IUser;
    setUserVSelected?: React.Dispatch<React.SetStateAction<boolean>>;
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const UserInfo = ({ user, setChanges, setUserVSelected }: Props) => {
    const { users, getFiltered, loading } = useAxiosUsers();

    const { standards, getFiltered: getStandards } = useAxiosStandards();

    useEffect(() => {
        getFiltered({ filter: { id: user.id } }, 1);
    }, [user]);

    useEffect(() => {
        getStandards({
            filter: {
                user: user?.id,
                state: true,
                status__in: ["PENDIENTE", "OBSERVADO"],
            },
        });
    }, [user]);

    useEffect(() => {
        if (setUserVSelected) {
            if (standards.length > 0) {
                setUserVSelected(true);
            } else {
                setUserVSelected(false);
            }
        }
    }, [standards]);

    console.log(typeof setUserVSelected);

    return (
        <div className={styles.container}>
            <div className={styles.leftContainer}>
                <div className={styles.imageContainer}>
                    <Image
                        src={user?.avatar || "/images/user.png"}
                        className={styles.image}
                        alt="profile"
                        width={128}
                        height={128}
                    />
                </div>
            </div>
            <div className={styles.rightContainer}>
                <div>
                    <span className={styles.title}>
                        {`${user.firstName} ${user.lastName} ${user.middleName}`}
                    </span>
                </div>
                <div>
       
                    <div>
                        <span>
                            {users.length > 0 && users[0].areaModel?.name}
                        </span>
                    </div>
                    <div>
                        <span>
                            {user.bornDate
                                ? dayjs().diff(
                                      dayjs(user.bornDate, "YYYY-MM-DD"),
                                      "year"
                                  )
                                : "--"}{" "}
                            años
                        </span>
                    </div>
                </div>
            </div>
            <div>
                <Button icon={<EditOutlined />} />
            </div>
        </div>
    );
};
