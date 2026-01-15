import {
    Button,
    DatePicker,
    Form,
    Input,
    Modal,
    Select,
    Upload,
    message,
} from "antd";
import React, { useEffect, useState } from "react";
import { EditOutlined, PlusOutlined, UploadOutlined } from "@ant-design/icons";
import useWindowSize from "@/hooks/utils/useWindowSize";
import { IUser } from "@/interfaces/users";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";
import dayjs from "dayjs";
import { UserFormatter } from "@/utils/formatters/users";
import { dateFormat } from "@/helpers/variables";

interface Props {
    setChanges: React.Dispatch<React.SetStateAction<boolean>>;
    record: IUser;
}

export const EditUserCardModal = ({ setChanges, record }: Props) => {
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const { width } = useWindowSize();

    const { edit } = useAxiosUsers();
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

    const onFinish = async (values: any) => {
        if (!record.id) return;
        setLoading(true);
        const formData = new FormData();
        formData.append("first_name", `${values.firstName}`);
        formData.append("last_name", `${values.lastName}`);
        formData.append("middle_name", `${values.middleName}`);
        formData.append("area", `${values.area}`);
        formData.append("company", `${values.company}`);
        if (values?.bornDate)
            formData.append(
                "born_date",
                `${values.bornDate.format("YYYY-MM-DD")}`
            );
        if (values?.avatar?.length > 0)
            formData.append("avatar", values?.avatar[0]?.originFileObj || null);
        const { status, fieldsErrors } = await edit(record.id, formData);
        if (status) setLoading(false);
        if (fieldsErrors) form.setFields(fieldsErrors);
        if (status === 200) {
            setChanges((prev) => !prev);
            message.success("Usuario actualizado");
            setOpen(false);
        }
    };

    useEffect(() => {
        getFilteredAreas({ filter: { state: true } });
    }, []);



    return (
        <div>
            <Modal
                title={`Editar usuario`}
                open={open}
                onCancel={() => setOpen(false)}
                onOk={() => form.submit()}
                confirmLoading={loading}
                width={"64rem"}
            >
                <Form
                    name={`editUserCard${record.id}`}
                    layout="vertical"
                    form={form}
                    onFinish={onFinish}
                    initialValues={{
                        ...record,
                        bornDate:
                            record.bornDate &&
                            dayjs(record.bornDate, "YYYY-MM-DD"),
                    }}
                >
                    <div className="autoGrid">
                        <Form.Item
                            name="firstName"
                            label="Nombre"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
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
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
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
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Input
                                placeholder="Ingrese el apellido materno"
                                maxLength={70}
                                showCount
                            />
                        </Form.Item>
                        <Form.Item
                            name="area"
                            label="Área"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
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
                                    <Select.Option
                                        value={e.id}
                                        key={`office${e.id}`}
                                    >
                                        {e.name}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                        <Form.Item
                            name="company"
                            label="Empresa"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            
                        </Form.Item>
                        <Form.Item
                            name="bornDate"
                            label="Fecha de nacimiento"
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <DatePicker
                                placeholder="Seleccione una fecha"
                                style={{ width: "100%" }}
                                format={dateFormat}
                            />
                        </Form.Item>
                        <Form.Item
                            name="avatar"
                            label="Foto de perfil"
                            valuePropName="avatar"
                            getValueFromEvent={normFile}
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Upload {...props}>
                                <Button icon={<UploadOutlined />}>
                                    Subir archivo
                                </Button>
                            </Upload>
                        </Form.Item>
                    </div>
                </Form>
            </Modal>
            <div>
                <Button
                    icon={width < 768 && <EditOutlined />}
                    type="primary"
                    onClick={() => {
                        setOpen(true);
                    }}
                >
                    {width > 768 && "Editar Perfil"}
                </Button>
            </div>
        </div>
    );
};
