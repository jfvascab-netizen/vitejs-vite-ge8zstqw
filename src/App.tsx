import React from 'react';

const data = [
  { name: 'Lima', cont: '98.2%', jee: 915, pend: 0, aus: '15%', nul: '10%' },
  { name: 'Puno', cont: '97.5%', jee: 24, pend: 0, aus: '20%', nul: '12%' },
  { name: 'Cusco', cont: '97.0%', jee: 54, pend: 0, aus: '18%', nul: '10%' },
  { name: 'Arequipa', cont: '97.8%', jee: 26, pend: 0, aus: '12%', nul: '8%' },
  { name: 'Junin', cont: '96.5%', jee: 32, pend: 0, aus: '14%', nul: '9%' },
  { name: 'Loreto', cont: '95.0%', jee: 33, pend: 25, aus: '25%', nul: '15%' },
  { name: 'Exterior', cont: '83.6%', jee: 120, pend: 297, aus: '65%', nul: '5%' },
];

export default function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Electoral 2026</h1>
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3">Región</th><th className="p-3">Avance</th><th className="p-3">JEE</th><th className="p-3">Pendientes</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.name} className="border-b hover:bg-gray-50">
                <td className="p-3 font-semibold">{row.name}</td>
                <td className="p-3">{row.cont}</td>
                <td className="p-3 text-red-600">{row.jee} <span className="text-xs">({row.nul})</span></td>
                <td className="p-3 text-orange-600">{row.pend} <span className="text-xs">({row.aus})</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}