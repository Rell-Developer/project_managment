"use client"
// Imports
import * as echarts from 'echarts';
import { useEffect } from 'react';
import type { GraphPropsT } from '../types';

// Componente de Gráfico de torta
export const PieGraph = ({ htmlId, data, title, subtitle="" }: GraphPropsT) => {
    // Variables
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Al renderizar
    useEffect(()=>{
        // Variables
        const chartDom = document.getElementById(htmlId)!;
        const myChart = echarts.init(chartDom, isDarkMode ? "dark":"light");
        // Opciones
        const option = {
            title: {
                text: title,
                subtext: subtitle,
                left: 'center'
            },
            tooltip: {
                trigger: 'item'
            },
            series: [
                {
                    type: 'pie',
                    radius: '60%',
                    data,
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        };
        // Creacion del chart
        myChart.setOption(option);
    });

    return (
        <div className='col-span-12 md:col-span-6 bg-color3 shadow border rounded-lg p-3'>
            <div className='font-bold'>
                <div
                    id={htmlId}
                    className="w-full flex justify-center text-foreground"
                    style={{height: "420px"}}
                ></div>
            </div>
        </div>
    )
}

// Componente gráfico de barra
export const BarGraph = ({ htmlId, data, title, subtitle="" }: GraphPropsT) => {
    // Variables
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    // Al renderizar
    useEffect(()=>{
        // Variables
        const chartDom = document.getElementById(htmlId)!;
        const myChart = echarts.init(chartDom, isDarkMode ? "dark":"light");
        // Opciones
        const option = {
            xAxis: {
                type: 'category',
                data: data.map( value => value.name)
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    data: data.map( val => val.value),
                    type: 'bar'
                }
            ]
        };

        // Creacion del chart
        myChart.setOption(option);
    });

    return (
        <div className='col-span-12 bg-color3 shadow border rounded-lg p-3'>
            <h3 className='text-center text-xl font-bold uppercase'>{ title }</h3>
            { subtitle && <p className='text-center text-lg'>{ subtitle }</p> }
            <div className='font-bold'>
                <div
                    id={htmlId}
                    className="w-full flex justify-center text-foreground"
                    style={{height: "420px"}}
                ></div>
            </div>
        </div>
    )
}