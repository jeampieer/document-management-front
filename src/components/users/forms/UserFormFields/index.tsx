import { roles } from "@/helpers/users";
import { dateFormat } from "@/helpers/variables";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";

import { IUser } from "@/interfaces/users";
import { UploadOutlined } from "@ant-design/icons";
import {
    Button,
    DatePicker,
    Form,
    Input,
    InputNumber,
    Select,
    Upload,
    message,
} from "antd";
import React, { useEffect } from "react";

interface Props {
    record?: IUser;
    isCreated?: boolean;
}

export const UserFormFields = ({ record, isCreated = false }: Props) => {
    const {
        areas,
        getFiltered: getFilteredAreas,
        loading: loadingAreas,
    } = useAxiosAreas();


    const props = {
        accept: ".jpg,.jpeg,.png,.gif",
        action: (file: File) => {
            return new Promise<string>((resolve, reject) => {
                if (file.size > 10 * 1024 * 1024) {
                    // Si el tamaño del archivo supera los 3MB, muestra un mensaje de error
                    message.error("El archivo debe ser menor a 10MB");
                    reject("");
                } else {
                    resolve("");
                }
            });
        },
        maxCount: 1,
        onRemove: () => {},
    };
    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    useEffect(() => {
        getFilteredAreas({ filter: { state: true } });
    }, []);


    return (
        <div className="autoGrid">
            {/* <Form.Item name="username"
                label = "Username"
                rules = {[
                    { required: true, message: "Este campo es requerido"}
                ]}
            >
                <Input 
                    placeholder='Ingrese el username' 
                    maxLength={30}
                    showCount
                />
            </Form.Item> */}
            {/* {
                ( (record) && !( record.isSuperUser || record.isStaff ) ) && (
                    <Form.Item name="password"
                        label = "Contraseña"
                        rules = {[
                            { required: true, message: "Este campo es requerido"}
                        ]}
                    >
                        <Input.Password placeholder='Ingrese la contraseña' maxLength={50}/>
                    </Form.Item>
                )
            } */}
            <Form.Item
                name="firstName"
                label="Nombre"
                rules={[{ required: true, message: "Este campo es requerido" }]}
            >
                <Input
                    placeholder="Ingrese el nombre"
                    maxLength={70}
                    showCount
                />
            </Form.Item>
            <Form.Item
                name="lastName"
                label="Apellido paterno"
                rules={[{ required: true, message: "Este campo es requerido" }]}
            >
                <Input
                    placeholder="Ingrese el apellido paterno"
                    maxLength={70}
                    showCount
                />
            </Form.Item>
            <Form.Item
                name="middleName"
                label="Apellido materno"
                rules={[{ required: true, message: "Este campo es requerido" }]}
            >
                <Input
                    placeholder="Ingrese el apellido materno"
                    maxLength={70}
                    showCount
                />
            </Form.Item>
            {isCreated && (
                <Form.Item
                    name="dni"
                    label="DNI"
                    rules={[
                        { required: true, message: "Este campo es requerido" },
                    ]}
                >
                    <Input
                        placeholder="Ingrese el DNI"
                        maxLength={8}
                        showCount
                    />
                </Form.Item>
            )}
            <Form.Item name="area" label="Área">
                <Select
                    placeholder="Seleccione una área"
                    showSearch
                    allowClear
                    loading={loadingAreas}
                    optionFilterProp="children"
                    filterOption={(input, option: any) =>
                        option.children
                            .toLowerCase()
                            .includes(input.toLowerCase())
                    }
                >
                    {areas.map((e) => (
                        <Select.Option value={e.id} key={`office${e.id}`}>
                            {e.name}
                        </Select.Option>
                    ))}
                </Select>
            </Form.Item>
            <Form.Item
                name="email"
                label="Email"
                rules={[
                    { required: true, message: "Este campo es requerido" },
                    { type: "email", message: "Ingrese un email válido" },
                ]}
            >
                <Input placeholder="Ingrese el email" />
            </Form.Item>
            <Form.Item name="phone" label="Teléfono">
                <Input
                    placeholder="Ingrese el teléfono"
                    maxLength={50}
                    showCount
                />
            </Form.Item>
            <Form.Item name="address" label="Dirección">
                <Input
                    placeholder="Ingrese la dirección"
                    maxLength={250}
                    showCount
                />
            </Form.Item>
            <Form.Item name="position" label="Puesto">
                <Input
                    placeholder="Ingrese el puesto"
                    maxLength={124}
                    showCount
                />
            </Form.Item>
            <Form.Item name="bornDate" label="Fecha de nacimiento">
                <DatePicker
                    placeholder="Seleccione una fecha"
                    style={{ width: "100%" }}
                    format={dateFormat}
                />
            </Form.Item>
            <Form.Item
                name="role"
                label="Rol"
                rules={[{ required: true, message: "Este campo es requerido" }]}
            >
                <Select placeholder="Seleccione un rol">
                    {roles.map((e) => (
                        <Select.Option id={e.id} key={e.id}>
                            {e.name}
                        </Select.Option>
                    ))}
                </Select>
            </Form.Item>
            {/* <Form.Item name="avatar"
                label = "Foto de perfil"
                valuePropName = "avatar" 
                getValueFromEvent = {normFile}
            >
                <Upload {...props}>
                    <Button icon = {<UploadOutlined />}>Subir archivo</Button>
                </Upload>
            </Form.Item> */}
        </div>
    );
};
