import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement);

export default function Dashboard({ lots = [] }){
  const counts = { lot:0, warehouse:0, available:0, unavailable:0 };
  lots.forEach(l => {
    counts[l.type] = (counts[l.type] || 0) + 1;
    if (l.available) counts.available++; else counts.unavailable++;
  });

  const data = {
    labels: ['Lots','Warehouses','Available','Unavailable'],
    datasets: [{ label: 'Count', data: [counts.lot||0, counts.warehouse||0, counts.available||0, counts.unavailable||0] }]
  };

  return <div style={{padding:12}}><Bar data={data} /></div>;
}
