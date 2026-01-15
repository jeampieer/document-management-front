import { Tag } from "antd";
import {
    AcceptedTag,
    PendingTag,
    RefusedTag,
    DeliveredTag,
    ReviewedTag,
    ObservedTag,
    Finalizedtag,
} from "../ui/tags";

export const renderStatusStandard: any = {
    ACEPTADO: <AcceptedTag />,
    FINALIZADO: <Finalizedtag />,
    PENDIENTE: <PendingTag />,
    OBSERVADO: <ObservedTag />,
    RECHAZADO: <RefusedTag />,
    ENTREGADO: <DeliveredTag />,
};

export const renderTypeCompany: any = {
    CONTRACTOR: "Contratista",
    EMPRESA: "Empresa",
};

export const renderStatusStandardDocument: any = {
    ACEPTADO: <AcceptedTag />,
    PENDIENTE: <PendingTag />,
    OBSERVADO: <ObservedTag />,
};

export const renderStatusAitDocument: any = {
    ACEPTADO: <AcceptedTag />,
    PENDIENTE: <PendingTag />,
    OBSERVADO: <ObservedTag />,
};

export const renderTypesStandard: any = {
    NUEVO: <Tag color="#25BE00">Nuevo</Tag>,
    REVALIDACION: <Tag color="#0090F3">Revalidación</Tag>,
};

export const renderStatusAit: any = {
    ACEPTADO: <AcceptedTag />,
    PENDIENTE: <PendingTag />,
    OBSERVADO: <RefusedTag />,
    ENTREGADO: <DeliveredTag />,
};

export const renderTypesAit: any = {
    NUEVO: <Tag color="#25BE00">Nuevo</Tag>,
    REVALIDACION: <Tag color="#0090F3">Revalidación</Tag>,
};
