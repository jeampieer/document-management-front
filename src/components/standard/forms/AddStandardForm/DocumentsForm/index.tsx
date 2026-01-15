import useWindowSize from "@/hooks/utils/useWindowSize";
import { IStandardDocument } from "@/interfaces/standard/standardDocument";
import {
    FileDoneOutlined,
    QuestionCircleOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import {
    Button,
    Card,
    Form,
    FormInstance,
    Popconfirm,
    Space,
    Switch,
    Table,
    Upload,
    message,
} from "antd";
import { ColumnsType } from "antd/es/table";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { useAxiosDocuments } from "@/hooks/documents/useAxiosDocuments";
import { IDocument } from "@/interfaces/documents";
import Link from "next/link";
import { URL_MEDIA } from "@/helpers/variables/urls";

const TitleCard = ({ title }: { title: string }) => {
    return (
        <div style={{ width: "100%", display: "flex" }}>
            <span
                style={{
                    textTransform: "uppercase",
                    color: "var(--main-color)",
                    fontWeight: 600,
                }}
            >
                {title}
            </span>
        </div>
    );
};

interface Props {
    form: FormInstance<any>;
}

export const DocumentsForm = ({ form }: Props) => {
    const { width } = useWindowSize();

    const [confirmLoading, setConfirmLoading] = useState(false);
    const { documents, getFiltered, loading } = useAxiosDocuments();

    const props = {
        accept: ".pdf,.docx",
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

    const columns: ColumnsType<IDocument> = [
        {
            key: "name",
            dataIndex: "name",
            title: "Nombre",
            render(value, record, index) {
                return <div>{value}</div>;
            },
        },
        {
            key: "formatAttachment",
            dataIndex: "formatAttachment",
            title: "Documento",
            align: "center",
            render(value, record, index) {
                return (
                    <div>
                        <Link
                            href={`${URL_MEDIA}${value}` || "#"}
                            target="_blank"
                        >
                            <Button type="link" icon={<FileDoneOutlined />} />
                        </Link>
                    </div>
                );
            },
        },
        {
            key: "options",
            title: "Opciones",
            dataIndex: "options",
            align: "center",
            render(value, record, index) {
                return (
                    <Space>
                        <Form.Item
                            name={`document-${record.id}`}
                            valuePropName={`document-${record.id}`}
                            getValueFromEvent={normFile}
                            rules={[
                                {
                                    required: true,
                                    message: "Este campo es requerido",
                                },
                            ]}
                        >
                            <Upload {...props}>
                                <Button icon={<UploadOutlined />}></Button>
                            </Upload>
                        </Form.Item>
                    </Space>
                );
            },
        },
    ];

    useEffect(() => {
        getFiltered({
            filter: { state: true },
            order_by: "created",
        });
    }, []);

    return (
        <Card
            hoverable
            title={<TitleCard title="LISTA DE DOCUMENTOS" />}
            className={styles.container}
            size={width < 768 ? "small" : "default"}
        >
            <div style={{ overflow: "auto" }}>
                <Table
                    dataSource={documents}
                    columns={columns}
                    loading={false}
                    size={width < 678 ? "small" : "small"}
                    pagination={false}
                    scroll={{ x: true }}
                />
            </div>
        </Card>
    );
};
