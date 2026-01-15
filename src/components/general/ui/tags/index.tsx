import { Tag } from "antd";

interface Props {
    count?: number;
}

export const AbsenceTag = ({ count }: Props) => {
    return (
        <Tag color="#5A636B">
            {typeof count == "number" ? `${count} Faltas` : `Falta`}
        </Tag>
    );
};

export const AcceptedTag = ({ count }: Props) => {
    return (
        <Tag color="#58C658">
            {typeof count == "number" ? `${count} Aceptados` : `Aceptado`}
        </Tag>
    );
};
export const Finalizedtag = ({ count }: Props) => {
    return (
        <Tag color="#58C658">
            {typeof count == "number" ? `${count} Finalizados` : `Finalizado`}
        </Tag>
    );
};

export const PendingTag = ({ count }: Props) => {
    return (
        <Tag color="#EFC30C">
            {typeof count == "number" ? `${count} Pendientes` : `Pendiente`}
        </Tag>
    );
};

export const ObservedTag = ({ count }: Props) => {
    return (
        <Tag color="#ED0F0F">
            {typeof count == "number" ? `${count} Observados` : `Observado`}
        </Tag>
    );
};

export const RefusedTag = ({ count }: Props) => {
    return (
        <Tag color="#ED0F0F">
            {typeof count == "number" ? `${count} Rechazados` : `Rechazado`}
        </Tag>
    );
};

export const DeliveredTag = ({ count }: Props) => {
    return (
        <Tag color="#58C658">
            {typeof count == "number" ? `${count} Entregados` : `Entregado`}
        </Tag>
    );
};

export const ReviewedTag = ({ count }: Props) => {
    return (
        <Tag color="#79D879">
            {typeof count == "number" ? `${count} Revisados` : `Revisado`}
        </Tag>
    );
};
