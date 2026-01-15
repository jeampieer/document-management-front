import React, { useEffect, useState } from "react";
import { Chart as ChartJS, registerables } from "chart.js";
import { Chart, Line, Doughnut, Pie } from "react-chartjs-2";
import styles from "./Dashboard.module.css";
import { useAxiosStandardProcesses, useAxiosStandards } from "@/hooks/standard";
import { useAxiosTeams, useAxiosUsers } from "@/hooks/users";
import { ChartOptions } from "chart.js";

// Registrar los componentes y elementos necesarios de Chart.js
ChartJS.register(...registerables);

const Dashboard = () => {
    const { standards, getFiltered: getStandards } = useAxiosStandards();
    const { standardProcesses, getFiltered: getSPS } =
        useAxiosStandardProcesses();
    const { users, getFiltered: getUsers } = useAxiosUsers();
    const { teams, getFiltered: getTeams } = useAxiosTeams();
    const [donutData, setDonutData] = useState<number[]>([0, 0, 0]);

    useEffect(() => {
        getStandards({ filter: { state: true } }, 1);
    }, []);
    useEffect(() => {
        getUsers({ filter: { state: true, team: 1 } });
    }, []);

    useEffect(() => {
        // Contar la cantidad de standards por status
        const countByStatus = (status: string) =>
            standards.filter((standard) => standard.status === status).length;

        setDonutData([
            countByStatus("PENDIENTE"),
            countByStatus("OBSERVADO"),
            countByStatus("FINALIZADO"),
        ]);
    }, [standards]);

    // Datos de ejemplo para el gráfico de líneas
    const lineTimeData = {
        labels: standards.map((s) => {
            const name = s.standardListModel?.name || "Sin nombre";
            // Divide el nombre en palabras y toma solo la segunda palabra
            const words = name.split(" ");
            return words.length > 1 ? words[1] : words[0]; // Si solo hay una palabra, muestra esa
        }),
        datasets: [
            {
                label: "Tiempo de Elaboración (días)",
                data: standards.map((s) => {
                    if (s.startElaboration && s.endElaboration) {
                        const start = new Date(s.startElaboration);
                        const end = new Date(s.endElaboration);
                        return (
                            (end.getTime() - start.getTime()) /
                            (1000 * 60 * 60 * 24)
                        ); // Días
                    }
                    return 0;
                }),
                fill: false,
                borderColor: "rgb(75, 192, 192)",
                tension: 0.1,
            },
            {
                label: "Tiempo de Aprobación (días)",
                data: standards.map((s) => {
                    if (s.startApproval && s.endApproval) {
                        const start = new Date(s.startApproval);
                        const end = new Date(s.endApproval);
                        return (
                            (end.getTime() - start.getTime()) /
                            (1000 * 60 * 60 * 24)
                        ); // Días
                    }
                    return 0;
                }),
                fill: false,
                borderColor: "rgb(54, 162, 235)",
                tension: 0.1,
            },
        ],
    };

    // Datos para el gráfico de barras apiladas por procesos y estado de los estándares
    const stackedBarData = {
        labels: ["Elaboración", "Revisión", "Aprobación"],
        datasets: [
            {
                label: "Pendiente",
                data: [
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Elaboración" &&
                            s.status === "PENDIENTE"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Revisión" &&
                            s.status === "PENDIENTE"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Aprobación" &&
                            s.status === "PENDIENTE"
                    ).length,
                ],
                backgroundColor: "rgb(238, 255, 0)",
            },
            {
                label: "Observado",
                data: [
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Elaboración" &&
                            s.status === "OBSERVADO"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Revisión" &&
                            s.status === "OBSERVADO"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Aprobación" &&
                            s.status === "OBSERVADO"
                    ).length,
                ],
                backgroundColor: "rgb(235, 162, 54)",
            },
            {
                label: "Finalizado",
                data: [
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Elaboración" &&
                            s.status === "FINALIZADO"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Revisión" &&
                            s.status === "FINALIZADO"
                    ).length,
                    standards.filter(
                        (s) =>
                            s.processModel?.name === "Aprobación" &&
                            s.status === "FINALIZADO"
                    ).length,
                ],
                backgroundColor: "rgb(54, 235, 162)",
            },
        ],
    };

    const optionsStackedBar = {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                stacked: true,
            },
            x: {
                stacked: true,
            },
        },
        plugins: {
            legend: {
                display: true,
            },
            title: {
                display: true,
                text: "ESTADO DE LOS ESTANDARES SEGÚN ETAPA",
                padding: {
                    top: 10,
                    bottom: 20,
                },
            },
        },
    };

    // Datos para el gráfico de dona
    const donutChartData = {
        labels: ["Pendiente", "Observado", "Finalizado"],
        datasets: [
            {
                data: donutData,
                backgroundColor: [
                    "rgb(238, 255, 0)", // Color para "Pendiente"
                    "rgb(235, 162, 54)", // Color para "Observado"
                    "rgb(54, 235, 162)", // Color para "Finalizado"
                ],
            },
        ],
    };

    // Opciones para el gráfico de dona
    const optionsDonut: ChartOptions<"doughnut"> = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
            },
            title: {
                display: true,
                text: "DISTRIBUCIÓN DE ESTANDARES POR ESTADO",
                padding: {
                    top: 10,
                    bottom: 20,
                },
            },
        },
    };

    const optionsPie = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const, // Posición de la leyenda (puede ser 'top', 'bottom', 'left', 'right')
            },
            title: {
                display: true,
                text: "DISTRUBICION DE ESTANDARES POR EQUIPO",
                padding: {
                    top: 10,
                    bottom: 20,
                },
            },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        const label = context.label || "";
                        const value = context.raw || 0;
                        return `${label}: ${value}%`; // Modifica el formato de la etiqueta del tooltip
                    },
                },
            },
        },
        // Otras opciones específicas para gráficos tipo 'pie'
        cutout: "0%", // Eliminar el agujero central del gráfico 'doughnut'
        animation: {
            animateScale: true, // Animación para la escala del gráfico
            animateRotate: true, // Animación para la rotación del gráfico
        },
    };

    // Datos para el gráfico de dona de distribución de estándares por equipo
    const teamDistributionData = {
        labels: ["Elaboración", "Revisión", "Aprobación"],
        datasets: [
            {
                data: [
                    standards.filter(
                        (s) => s.processModel?.name === "Elaboración"
                    ).length,
                    standards.filter((s) => s.processModel?.name === "Revisión")
                        .length,
                    standards.filter(
                        (s) => s.processModel?.name === "Aprobación"
                    ).length,
                ],
                backgroundColor: [
                    "rgb(54, 162, 235)",
                    "rgb(218, 210, 53)",
                    "rgb(54, 235, 162)",
                ],
            },
        ],
    };

    // Opciones comunes para los gráficos de líneas
    const optionsLine: ChartOptions<"line"> = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
            },
            title: {
                display: true,
                text: "TIEMPO DE ELBORACIÓN Y APROBACIÓN DE ESTÁNDARES",
                padding: {
                    top: 10,
                    bottom: 20,
                },
            },
        },
        scales: {
            x: {
                ticks: {
                    callback: function (
                        value: any,
                        index: number,
                        ticks: any[]
                    ) {
                        const label = this.getLabelForValue(value as number);
                        return label.length > 10
                            ? `${label.slice(0, 10)}...`
                            : label;
                    },
                    maxRotation: 0, // Evita que las etiquetas se roten
                    minRotation: 0, // Evita que las etiquetas se roten
                },
            },
        },
    };

    return (
        <div className={styles.container}>
            <div className={styles.line}>
                <Line
                    data={lineTimeData}
                    options={optionsLine}
                    style={{ maxWidth: "100%" }}
                />
            </div>
            <div className={styles.dona}>
                <Doughnut
                    data={donutChartData}
                    options={optionsDonut}
                    style={{ maxWidth: "100%" }}
                />
            </div>
            <div className={styles.bar}>
                <Chart
                    type="bar"
                    data={stackedBarData}
                    options={optionsStackedBar}
                    style={{ maxWidth: "100%" }}
                />
            </div>
            <div className={styles.dona}>
                <Pie
                    data={teamDistributionData}
                    options={optionsPie}
                    style={{ maxWidth: "100%" }}
                />
            </div>
        </div>
    );
};

export default Dashboard;
