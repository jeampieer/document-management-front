// import { Card, Form, FormInstance, Input, Radio, Typography } from "antd";
// import React from "react";
// import styles from './styles.module.css';
// import useWindowSize from "@/hooks/utils/useWindowSize";


// const TitleCard = ({ title }: { title: string }) => {
// 	return (
// 		<div style={{ width: "100%", display: "flex" }}>
// 			<span
// 				style={{
// 					textTransform: "uppercase",
// 					color: "var(--main-color)",
// 					fontWeight: 600,
// 				}}
// 			>
// 				{title}
// 			</span>
// 		</div>
// 	);
// };

// interface Props {
// 	form: FormInstance<any>;
// }

// export const EmailsForm = ({ form }: Props) => {

// 	const { width } = useWindowSize();

// 	return (
// 		<Card
//             hoverable
//             title={<TitleCard title="CORREOS"/>}
//             className={styles.container}
// 			size={ width < 768 ? "small" : "default" }
//         >
// 			<div className={styles.body}>
// 				<Form.Item
// 					name="responsibleEmail"
// 					rules={[
// 						{ required: true, message: "Este campo es requerido" },
// 						{ type: "email", message: "Ingrese un email válido" }
// 					]}
// 					className={styles.email}
// 					label="Correo del responsable"
// 				>
// 					<Input
// 						placeholder="Ingrese el correo del reponsable de la solicitud"
// 						maxLength={128}
// 						disabled
// 					/>
// 				</Form.Item>
// 				<Form.Item
// 					name="driverEmail"
// 					rules={[
// 						{ required: true, message: "Este campo es requerido" },
// 						{ type: "email", message: "Ingrese un email válido" }
// 					]}
// 					className={styles.email}
// 					label="Correo del conductor"
// 				>
// 					<Input
// 						placeholder="Ingrese el correo del conductor"
// 						maxLength={128}
// 						disabled
// 					/>
// 				</Form.Item>
// 			</div>
// 		</Card>
// 	);
// };
