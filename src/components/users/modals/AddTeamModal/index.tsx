import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Modal, message } from "antd";
import React, { useState } from "react";
import { TeamFormatter } from "@/utils/formatters/users";
import { useAxiosTeams } from "@/hooks/users/useAxiosTeams";
import { TeamFormFields } from "../../forms/TeamFormFields";

interface Props {
  setChanges: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AddTeamModal = ({ setChanges }: Props) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const { create, edit } = useAxiosTeams();

  const onFinish = async (values: any) => {
    setLoading(true);
    const data = TeamFormatter.toDB(values);
    const { status, fieldsErrors, newTeam } = await create(data);
    if (status) setLoading(false);
    if (fieldsErrors) form.setFields(fieldsErrors);
    if (status === 201) {
      message.success("Equipo creado correctamente");
      form.resetFields();
      setOpen(false);
      setChanges((prev) => !prev);
    }
  };

  return (
    <div>
      <Modal
        title="Agregar equipo"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={loading}
        width={"64rem"}
      >
        <Form name="addTeam" layout="vertical" form={form} onFinish={onFinish}>
          <TeamFormFields isCreated={true} />
        </Form>
      </Modal>
      <div>
        <Button
          icon={<PlusOutlined />}
          type="primary"
          onClick={() => setOpen(true)}
        >
          Agregar
        </Button>
      </div>
    </div>
  );
};
