import { PlusOutlined } from "@ant-design/icons";
import { message, Modal } from "antd";
import Upload from "antd/lib/upload/Upload";
import React, { useState } from "react";
import styles from "./styles.module.css";
import { IUserDB, IUser } from "../../../../interfaces/users";

interface Props {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    avatar?: string;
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
    user: IUser;
    getOne: (
        filters?: {},
        page?: number | undefined
    ) => Promise<{ status: any }>;
}

const uploadButton = (
    <div
        style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
        }}
    >
        <PlusOutlined />
        <div
            style={{
                marginTop: 8,
            }}
        >
            Cargar
        </div>
    </div>
);

export const EditProfileAvatar = ({
    open,
    setOpen,
    avatar,
    edit,
    user,
    getOne,
}: Props) => {
    const [file, setFile] = useState<File | undefined>(undefined);
    const [loading, setLoading] = useState(false);

    const props = {
        accept: "image/png, image/jpeg, image/jpg",
        action: (file: File) => {
            return new Promise<string>((resolve, reject) => {
                if (file.size > 10 * 1024 * 1024) {
                    // Si el tamaño del archivo supera los 5MB, muestra un mensaje de error
                    message.error("El archivo debe ser menor a 10MB");
                    reject("");
                } else {
                    setFile(file);
                    resolve("");
                }
            });
        },
        maxCount: 1,
        onRemove: () => {
            setFile(undefined);
        },
    };

    const onFinish = async () => {
        if (!(user && user.id)) return;

        const formData = new FormData();
        if (file !== undefined) {
            formData.append("avatar", file);
        }

        setLoading(true);
        const { status, fieldsErrors } = await edit(user.id, formData);
        if (status) setLoading(false);
        if (status === 200) {
            setOpen(false);
            message.success("Avatar editado.");
            setFile(undefined);
            setOpen(false);
            getOne({ filter: { id: user.id } });
        }
    };

    return (
        <Modal
            open={open}
            title="Editar foto de perfil"
            onCancel={() => setOpen(false)}
            okButtonProps={{ loading: loading }}
            onOk={() => {
                onFinish();
            }}
        >
            <Upload {...props}>{uploadButton}</Upload>
        </Modal>
    );
};
