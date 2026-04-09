'use client';

import { useState } from "react";
import { Empleado } from "../types/empleado";

type Props = {
  onAdd: (empleado: Omit<Empleado, "id">) => void;
};

export default function EmpleadoForm({ onAdd }: Props) {
  const [form, setForm] = useState<Omit<Empleado, "id">>({
    id_usuario: "",
    nombre: "",
    primer_apellido: "",
    segundo_apellido: "",
    correo: "",
    estado: "",
    prioridades: ""
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    if (!form.nombre.trim()) return;

    onAdd(form);

    setForm({
      id_usuario: "",
      nombre: "",
      primer_apellido: "",
      segundo_apellido: "",
      correo: "",
      estado: "",
      prioridades: ""
    });
  };

  return (
    <div className="grid grid-cols-2 gap-2 mb-4">
      {Object.keys(form).map((key) => (
        <input
          key={key}
          className="border p-2"
          placeholder={key}
          value={form[key as keyof typeof form]}
          onChange={(e) => handleChange(key, e.target.value)}
        />
      ))}

      <button
        className="bg-blue-500 text-white p-2 col-span-2"
        onClick={handleSubmit}
      >
        Agregar Empleado
      </button>
    </div>
  );
}