import { Button, Form, Modal, message } from "antd";
import React, { useEffect, useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useAxiosTeams } from "@/hooks/users/useAxiosTeams";
import { TeamFormatter } from "@/utils/formatters/users";
import { ITeam } from "@/interfaces/users";
import { TeamFormFields } from "../../forms/TeamFormFields";

interface Props {
  setChanges: React.Dispatch<React.SetStateAction<boolean>>;
  record: ITeam;
}

export const EditTeamModal = ({ setChanges, record }: Props) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const { edit } = useAxiosTeams();

  const onFinish = async (values: any) => {
    if (!record.id) return;
    setLoading(true);
    const data = TeamFormatter.toDB(values);
    const { status, fieldsErrors } = await edit(record.id, data);
    if (status) setLoading(false);
    if (fieldsErrors) form.setFields(fieldsErrors);
    if (status === 200) {
      setChanges((prev) => !prev);
      message.success("Equipo actualizado");
      setOpen(false);
    }
  };

  return (
    <div>
      <Modal
        title={`Editar equipo`}
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={loading}
        width={"64rem"}
      >
        <Form
          name={`editTeam${record.id}`}
          layout="vertical"
          form={form}
          onFinish={onFinish}
          initialValues={{ ...record, avatar: undefined }}
        >
          <TeamFormFields record={record} />
        </Form>
      </Modal>
      <div>
        <Button
          icon={<EditOutlined />}
          type="primary"
          onClick={() => setOpen(true)}
        ></Button>
      </div>
    </div>
  );
};
