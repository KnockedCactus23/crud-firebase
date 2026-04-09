'use client';

import { Empleado } from "../types/empleado";

type Props = {
  empleados: Empleado[];
  onDelete: (id: string) => void;
  onEdit: (emp: Empleado) => void;
};

export default function EmpleadoList({ empleados, onDelete, onEdit }: Props) {
  return (
    <div className="grid gap-4 mt-4">
      {empleados.map((emp) => (
        <div
          key={emp.id}
          className="bg-white shadow-md rounded-xl p-4 flex justify-between items-center"
        >
          <div>
            <p className="font-bold text-lg">
              {emp.nombre} {emp.primer_apellido}
            </p>
            <p className="text-sm text-gray-600">{emp.correo}</p>
            <p className="text-xs text-gray-500">
              Prioridad: {emp.prioridades}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              className="px-3 py-1 bg-yellow-500 text-white rounded"
              onClick={() => onEdit(emp)}
            >
              Editar
            </button>

            <button
              className="px-3 py-1 bg-red-500 text-white rounded"
              onClick={() => onDelete(emp.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}