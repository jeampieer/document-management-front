// import { statusList } from '@/helpers/variables/documents';
import { useAxiosAreas } from "@/hooks/users/useAxiosAreas";
import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";
import { IStandard } from "@/interfaces/standard";
import { UploadOutlined } from "@ant-design/icons";
import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
  Slider,
  Upload,
  message,
} from "antd";
import React, { useEffect } from "react";

interface Props {
  record?: IStandard;
  isCreated?: boolean;
}

export const StandardFormFields = ({ record, isCreated = false }: Props) => {
  const {
    areas,
    getFiltered: getFilteredAreas,
    loading: loadingAreas,
  } = useAxiosAreas();
  const {
    users,
    getFiltered: getFilteredUsers,
    loading: loadingUsers,
  } = useAxiosUsers();

  const props = {
    accept: ".pdf, .docx, .xlsx, .pptx",
    action: (file: File) => {
      return new Promise<string>((resolve, reject) => {
        if (file.size > 15 * 1024 * 1024) {
          // Si el tamaño del archivo supera los 5MB, muestra un mensaje de error
          message.error("El archivo debe ser menor a 15MB");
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

  useEffect(() => {
    getFilteredUsers({ filter: { state: true } });
  }, []);

  return (
    <div>
      <div className="autoGrid">
        {/* <Form.Item
          name="name"
          label="Nombre"
          rules={[{ required: true, message: "Este campo es requerido" }]}
        >
          <Input placeholder="Seleccione Standard" maxLength={128} showCount />
        </Form.Item> */}
        {/* <Form.Item name="version"
                    label = "Versión"
                    rules = {[
                        { required: true, message: "Este campo es requerido"}
                    ]}
                >
                    <Input 
                        placeholder='Ingrese la versión' 
                        maxLength={16}
                        showCount
                    />
                </Form.Item> */}
        {/* <Form.Item
          name="name"
          label="Persona responsable"
          rules={[{ required: true, message: "Este campo es requerido" }]}
        >
          <Select
            placeholder="Seleccione un usuario"
            showSearch
            allowClear
            loading={loadingUsers}
            optionFilterProp="children"
            filterOption={(input, option: any) =>
              option.children.toLowerCase().includes(input.toLowerCase())
            }
          >
            {users.map((i) => (
              <Select.Option
                key={i.id}
                value={i.id}
              >{`${i.firstName} ${i.lastName}`}</Select.Option>
            ))}
          </Select>
        </Form.Item> */}


        <Form.Item name="start_elaboration" label="Fecha de inicio de elaboración">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="end_elaboration" label="Fecha de fin de elaboración">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="start_revision" label="Fecha de inicio de revisión">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="end_revision" label="Fecha de fin de revisión">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="start_approval" label="Fecha de inicio de aprobación">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="end_approval" label="Fecha de fin de aprobación">
            <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        {/* <Form.Item
          name="datetime"
          label="Fecha"
          rules={[{ required: true, message: "Este campo es requerido" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item> */}
        {/* {isCreated && (
          <Form.Item
            name="attachment"
            label="Archivo"
            valuePropName="attachment"
            getValueFromEvent={normFile}
            rules={[{ required: true, message: "Este campo es requerido" }]}
          >
            <Upload {...props}>
              <Button icon={<UploadOutlined />}>Subir archivo</Button>
            </Upload>
          </Form.Item>
        )} */}
      </div>
      {!isCreated && (
        <div className="autoGrid">
          {/* <Form.Item
            name="percentageElaborationStatus"
            label="Estado de elaboración"
          >
            <Slider />
            <Select
                                placeholder = "Seleccione un estado"
                                showSearch
                                allowClear
                                optionFilterProp = "children"
                                filterOption = {(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
                            >
                                {statusList.map(i => (
                                    <Select.Option key={i.id} value={i.id}>{i.name}</Select.Option>
                                ))}
                            </Select>
          </Form.Item> */}
          {/* <Form.Item name="percentageReviewStatus" label="Estado de revisión">
            <Slider />
            <Select
                                placeholder = "Seleccione un estado"
                                showSearch
                                allowClear
                                optionFilterProp = "children"
                                filterOption = {(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
                            >
                                {statusList.map(i => (
                                    <Select.Option key={i.id} value={i.id}>{i.name}</Select.Option>
                                ))}
                            </Select>
          </Form.Item> */}
          {/* <Form.Item name="userReviewStatus" label="Usuario de revisión">
            <Select
              placeholder="Seleccione un usuario"
              showSearch
              allowClear
              loading={loadingUsers}
              optionFilterProp="children"
              filterOption={(input, option: any) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
            >
              {users.map((i) => (
                <Select.Option
                  key={i.id}
                  value={i.id}
                >{`${i.firstName} ${i.lastName}`}</Select.Option>
              ))}
            </Select>
          </Form.Item> */}
          {/* <Form.Item
            name="datetimeReviewStatus"
            label="Fecha de estado de revisión"
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item> */}
          {/* <Form.Item
            name="percentageApprovalStatus"
            label="Estado de aprobación"
          >
            <Slider />
            <Select
                                placeholder = "Seleccione un estado"
                                showSearch
                                allowClear
                                optionFilterProp = "children"
                                filterOption = {(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
                            >
                                {statusList.map(i => (
                                    <Select.Option key={i.id} value={i.id}>{i.name}</Select.Option>
                                ))}
                            </Select>
          </Form.Item> */}
          {/* <Form.Item name="userApprovalStatus" label="Usuario de aprobación">
            <Select
              placeholder="Seleccione un usuario"
              showSearch
              allowClear
              loading={loadingUsers}
              optionFilterProp="children"
              filterOption={(input, option: any) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
            >
              {users.map((i) => (
                <Select.Option
                  key={i.id}
                  value={i.id}
                >{`${i.firstName} ${i.lastName}`}</Select.Option>
              ))}
            </Select>
          </Form.Item> */}
          {/* <Form.Item
            name="datetimeApprovalStatus"
            label="Fecha de estado de aprobación"
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item> */}
        </div>
      )}
    </div>
  );
};
