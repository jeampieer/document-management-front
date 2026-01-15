// import { Card, Form, FormInstance, Input, Radio, Typography } from "antd";
// import React, { useContext, useEffect } from "react";
// import styles from "./styles.module.css";
// import useWindowSize from "@/hooks/utils/useWindowSize";
// import { AuthContext } from "@/context/auth";
// import { useAxiosUsers } from "@/hooks/users/useAxiosUsers";

// const TitleCard = ({ title }: { title: string }) => {
//     return (
//         <div style={{ width: "100%", display: "flex" }}>
//             <span
//                 style={{
//                     textTransform: "uppercase",
//                     color: "var(--main-color)",
//                     fontWeight: 600,
//                 }}
//             >
//                 {title}
//             </span>
//         </div>
//     );
// };

// interface Props {
//     form: FormInstance<any>;
//     userId?: number | string;
//     driverEmail?: string;
// }

// export const EmailsForm = ({ form, driverEmail }: Props) => {
//     const { user: userContext } = useContext(AuthContext);
//     const { width } = useWindowSize();

//     const { users, getFiltered } = useAxiosUsers();

//     useEffect(() => {
//         form.setFieldValue("responsibleEmail", users[0]?.email);
//         form.setFieldValue("driverEmail", driverEmail);
//     }, [users]);

//     useEffect(() => {
//         getFiltered({ filter: { state: true, pk: userContext?.id } });
//     }, [userContext]);

//     return (
//         <Card
//             hoverable
//             title={<TitleCard title="CORREOS" />}
//             className={styles.container}
//             size={width < 768 ? "small" : "default"}
//         >
//             <div className={styles.body}>
//                 <Form.Item
//                     name="responsibleEmail"
//                     rules={[
//                         { required: true, message: "Este campo es requerido" },
//                         { type: "email", message: "Ingrese un email válido" },
//                     ]}
//                     className={styles.email}
//                     label="Correo del responsable"
//                     // initialValue={}
//                 >
//                     <Input
//                         placeholder="Ingrese el correo del reponsable de la solicitud"
//                         maxLength={128}
//                     />
//                 </Form.Item>
//                 <Form.Item
//                     name="driverEmail"
//                     rules={[
//                         { required: true, message: "Este campo es requerido" },
//                         { type: "email", message: "Ingrese un email válido" },
//                     ]}
//                     className={styles.email}
//                     label="Correo del conductor"
//                 >
//                     <Input
//                         placeholder="Ingrese el correo del conductor"
//                         maxLength={128}
//                     />
//                 </Form.Item>
//             </div>
//         </Card>
//     );
// };
