import { Button, Form, Input, message, Select, Switch, Upload } from "antd";
import React, { useEffect, useState } from "react";
import styles from "../styles.module.css";
import { IArea, IUser, IUserDB } from "@/interfaces/users";

interface CorporateInfoTabProps {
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
  setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const CorporateInfoTab = ({
  user,
  areas,
  edit,
  setChanges: setChangesP,
}: CorporateInfoTabProps) => {
  const { Option } = Select;
  const [form] = Form.useForm();
  const [changes, setChanges] = useState(false);
  const [loadingButton, setLoadingButton] = useState(false);
  const [file, setFile] = useState<File | undefined>(undefined);

  const onFinish = async (values: IUser) => {
    console.log(values);
    if (!user.id) return;
    setLoadingButton(true);
    const formData = new FormData();
    formData.append("area", `${values.area}`);
    if (values.email) {
      formData.append("email", `${values.email}`);
    }
    const { status } = await edit(user.id, formData);
    if (status) setLoadingButton(false);
    if (status === 200) {
      message.success("Datos actualizados correctamente.");
      setChangesP((prev) => !prev);
    }
  };

  const props = {
    accept: ".jpg,.jpeg,.png,.gif",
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
      form.setFieldsValue({ sign: undefined });
    },
  };

  useEffect(() => {
    form.setFieldsValue({
      ...user,
    });
  }, [user]);

  return (
    <div className={styles.tabContainer}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <div className={styles.grid}>
          <Form.Item
            name="company"
            label="Empresa"
            rules={[
              {
                required: true,
                message: "Empresa es requerida",
              },
            ]}
          >
          </Form.Item>
          <Form.Item
            name="area"
            label="Área"
            rules={[
              {
                required: true,
                message: "Área es requerida",
              },
            ]}
          >
            <Select
              placeholder="Seleccione área"
              showSearch
              optionFilterProp="children"
              filterOption={(input, option: any) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
              onChange={() => setChanges(true)}
            >
              {areas.map((area) => (
                <Option value={area.id} key={area.id}>
                  {area.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="email"
            label="Correo electrónico corporativo"
            rules={[
              {
                type: "email",
                message: "Correo no válido",
              },
            ]}
          >
            <Input
              placeholder="Ingresa el correo electrónico corporativo"
              onChange={() => setChanges(true)}
            />
          </Form.Item>
        </div>
        <div>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!changes}
            loading={loadingButton}
          >
            Guardar
          </Button>
        </div>
      </Form>
    </div>
  );
};
