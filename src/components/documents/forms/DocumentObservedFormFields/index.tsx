import { docTypes } from "@/helpers/documents";
import { IDocument } from "@/interfaces/documents";
import { IStandardDocument } from "@/interfaces/standard";
import { UploadOutlined } from "@ant-design/icons";

import {
    Button,
    Form,
    FormInstance,
    Input,
    InputNumber,
    Select,
    Switch,
    Upload,
    message,
} from "antd";
import { resolve } from "path";
import React, { useEffect } from "react";

interface Props {
    record?: IStandardDocument;
    isCreated?: boolean;
    form?: FormInstance<any>;
}

export const DocumentObservedFormFields = ({
    record,
    isCreated = false,
    form,
}: Props) => {
    const props = {
        accept: ".docx,.pdf,.xlsx",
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

    return (
        <div className="autoGrid">
            
            <Form.Item
                name="attachmentObserved"
                label="Documento"
                valuePropName="attachmentObserved"
                getValueFromEvent={normFile}
            >
                <Upload {...props}>
                    <Button icon={<UploadOutlined />}>Subir archivo</Button>
                </Upload>
            </Form.Item>
            {/* <Form.Item name="optional" label="¿Es opcional?">
                <Switch onChange={(e) => form?.setFieldValue("optional", e)} />
            </Form.Item> */}
            
            {/* Archivo observador */}
            {/* <Form.Item
                name="formatAttachment"
                label="Archivo observador"
                valuePropName="formatAttachment"
                getValueFromEvent={normFile}
            >
                <Upload {...props}>
                    <Button icon={<UploadOutlined />}>Subir archivo</Button>
                </Upload>
            </Form.Item> */}
            {/* <Form.Item name="optional" label="¿Es opcional?">
                <Switch onChange={(e) => form?.setFieldValue("optional", e)} />
            </Form.Item> */}

            {/* Archivo completado */}
            {/* <Form.Item
                name="attachmentCompleted"
                label="Archivo completado"
                valuePropName="attachmentCompleted"
                getValueFromEvent={normFile}
            >
                <Upload {...props}>
                    <Button icon={<UploadOutlined />}>Subir archivo</Button>
                </Upload>
            </Form.Item> */}
            {/* <Form.Item name="optional" label="¿Es opcional?">
                <Switch onChange={(e) => form?.setFieldValue("optional", e)} />
            </Form.Item> */}
        </div>
    );
};
