import { docTypes } from "@/helpers/documents";
import { IDocument } from "@/interfaces/documents";
import { IStandard, IStandardDocument } from "@/interfaces/standard";
import { UploadOutlined } from "@ant-design/icons";
import {
    Button,
    Form,
    FormInstance,
    Input,
    InputNumber,
    Radio,
    Upload,
    message,
} from "antd";
import React, { useEffect } from "react";

interface Props {
    record?: IStandardDocument;
    isCreated?: boolean;
    form?: FormInstance<any>;
    standard?: IStandard;
}

export const EditDocumentFormFields = ({
    record,
    isCreated = false,
    form,
    standard,
}: Props) => {
    const props = {
        accept: ".docx,.pdf,.xlsx",
        action: (file: File) => {
            return new Promise<string>((resolve, reject) => {
                if (file.size > 10 * 1024 * 1024) {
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

    return (
        <div className="autoGrid">
            <Form.Item
                name="name"
                label="Nombre"
                rules={[{ required: true, message: "Este campo es requerido" }]}
            >
                <Input
                    placeholder="Ingrese el nombre"
                    maxLength={128}
                    showCount
                />
            </Form.Item>
            {/* Archivo guía */}
            {/* <Form.Item
                name="attachmentCompleted"
                label="Documento"
                valuePropName="attachmentCompleted"
                getValueFromEvent={normFile}
            >
                <Upload {...props}>
                    <Button icon={<UploadOutlined />}>Subir documento</Button>
                </Upload>
            </Form.Item>
            {/* Principal o anexo - Botón de radio */}
            <Form.Item
                name="type"
                label="Tipo de Documento"
                rules={[
                    {
                        required: true,
                        message: "Por favor seleccione el tipo de documento",
                    },
                ]}
                initialValue="anexo" // Valor inicial por defecto
            >
                <Radio.Group>
                    <Radio value="principal">
                        {standard?.isProtocol ? "Protocolo" : "Estándar"}
                    </Radio>
                    <Radio value="anexo">Anexo</Radio>
                </Radio.Group>
            </Form.Item>
        </div>
    );
};
