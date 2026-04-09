'use client';

import { useEffect, useState } from "react";
import { Empleado } from "../types/empleado";

type Props = {
  empleado: Empleado | null;
  onClose: () => void;
  onSave: (id: string, data: Partial<Empleado>) => void;
};

export default function EmpleadoModal({ empleado, onClose, onSave }: Props) {
  const [form, setForm] = useState({
    nombre: "",
    primer_apellido: "",
    segundo_apellido: "",
    correo: "",
    prioridades: ""
  });

  useEffect(() => {
    if (empleado) {
      setForm({
        nombre: empleado.nombre || "",
        primer_apellido: empleado.primer_apellido || "",
        segundo_apellido: empleado.segundo_apellido || "",
        correo: empleado.correo || "",
        prioridades: empleado.prioridades || ""
      });
    }
  }, [empleado]);

  if (!empleado) return null;

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    onSave(empleado.id, form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-xl font-bold mb-4 text-gray-900">
          Editar Empleado
        </h2>

        <div className="flex flex-col gap-2">
          {Object.entries(form).map(([key, value]) => (
            <input
              key={key}
              className="border p-2 rounded text-black"
              placeholder={key}
              value={value}
              onChange={(e) => handleChange(key, e.target.value)}
            />
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            className="px-4 py-2 bg-gray-300 text-black rounded"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={handleSubmit}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}