import { ITeam } from "@/interfaces/users";
import { Form, Input } from "antd";
import React from "react";

interface Props {
  record?: ITeam;
  isCreated?: boolean;
}

export const TeamFormFields = ({ record, isCreated = false }: Props) => {
  return (
    <div className="autoGrid">
      <Form.Item
        name="name"
        label="Nombre"
        rules={[{ required: true, message: "Este campo es requerido" }]}
      >
        <Input placeholder="Ingrese el nombre" maxLength={128} showCount />
      </Form.Item>
    </div>
  );
};
