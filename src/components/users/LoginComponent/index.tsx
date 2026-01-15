import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Form, Input, Button, message } from "antd";
import { useRouter } from "next/router";
import React, { useContext, useState } from "react";
import styles from "./styles.module.css";
import { AuthContext } from "@/context/auth";
type LoginFormProps = {
  username: string;
  password: string;
};

export const LoginComponent = () => {
  const { login } = useContext(AuthContext);
  const router = useRouter();
  const [loadingButton, setLoadingButton] = useState(false);

  const onSubmit = async (values: LoginFormProps) => {
    const { username, password } = values;
    router.push(`/`);
    setLoadingButton(true);
    const isValid = await login(username, password);
    if (!isValid) {
      setLoadingButton(false);
      message.error("Credenciales incorrectas.");
      return;
    }

    message.success("Sesión iniciada.");
    const destination = router.query.p?.toString() || "/";
    setLoadingButton(false);
    router.replace(destination);
  };

  return (
    <div>
      <Form onFinish={onSubmit} name="login">
        <div className={styles.inputContainer}>
          <label>Usuario</label>
          <Form.Item
            name="username"
            rules={[
              {
                required: true,
                message: "Ingrese su usuario",
              },
            ]}
          >
            <Input
              className={styles.input}
              prefix={<UserOutlined style={{ color: "#003d80" }} />}
              size="large"
              placeholder="Ingrese su usuario"
            />
          </Form.Item>
        </div>
        <div className={styles.inputContainer}>
          <label>Contraseña</label>
          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "Ingresa tu contraseña",
              },
            ]}
          >
            <Input.Password
              className={styles.input}
              prefix={<LockOutlined style={{ color: "#003d80" }} />}
              size="large"
              placeholder="Ingrese su contraseña"
            />
          </Form.Item>
        </div>
        <div className={styles.inputSubmitContainer}>
          <Button
            htmlType="submit"
            loading={loadingButton}
            className={styles.button}
            style={{ backgroundColor: "#00B7DF", borderColor: "#00B7DF" }}
            type="primary"
            size="middle"
          >
            INGRESAR
          </Button>
        </div>
      </Form>
    </div>
  );
};
