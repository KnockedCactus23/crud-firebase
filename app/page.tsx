'use client';

import { useEffect, useState } from "react";
import { Empleado } from "../app/types/empleado";
import EmpleadoForm from "../app/components/EmpleadoForm";
import EmpleadoList from "../app/components/EmpleadoList";
import EmpleadoModal from "../app/components/EmpleadoModal";
import {
  getEmpleados,
  addEmpleado,
  deleteEmpleado,
  updateEmpleado
} from "../app/services/empleadoServices";

export default function Home() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [selectedEmpleado, setSelectedEmpleado] = useState<Empleado | null>(null);

  const loadEmpleados = async () => {
    const data = await getEmpleados();
    setEmpleados(data);
  };

  useEffect(() => {
    const load = async () => {
      await loadEmpleados();
    };
    load();
  }, []);

  const handleAdd = async (empleado: Omit<Empleado, "id">) => {
    await addEmpleado(empleado);
    loadEmpleados();
  };

  const handleDelete = async (id: string) => {
    await deleteEmpleado(id);
    loadEmpleados();
  };

  const handleSaveEdit = async (id: string, data: Partial<Empleado>) => {
    await updateEmpleado(id, data);
    loadEmpleados();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-black">
        Gestión de Empleados
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow text-black">
        <EmpleadoForm onAdd={handleAdd} />
      </div>

      <div className="max-w-3xl mx-auto text-black">
        <EmpleadoList
          empleados={empleados}
          onDelete={handleDelete}
          onEdit={setSelectedEmpleado}
        />
      </div>

      {/* MODAL */}
      <EmpleadoModal
        empleado={selectedEmpleado}
        onClose={() => setSelectedEmpleado(null)}
        onSave={handleSaveEdit}
      />
    </div>
  );
}

/*'use client';

import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  DocumentData
} from 'firebase/firestore';
import { db } from '../firebase';

type Item = {
  id: string;
  inputText: string;
};

export default function Home() {
  const [inputText, setInputText] = useState<string>('');
  const [items, setItems] = useState<Item[]>([]);

  const fetchItems = async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, 'items'));

    const itemsList: Item[] = snapshot.docs.map((doc) => {
      const data = doc.data() as DocumentData;

      return {
        id: doc.id,
        inputText: data.inputText
      };
    });

    setItems(itemsList);
  };

  useEffect(() => {
    const loadItems = async () => {
      await fetchItems();
    };

    loadItems();
  }, []);

  const handleAdd = async (): Promise<void> => {
    if (!inputText.trim()) return;

    await addDoc(collection(db, 'items'), { inputText });
    setInputText('');
    await fetchItems();
  };

  const handleDelete = async (id: string): Promise<void> => {
    await deleteDoc(doc(db, 'items', id));
    await fetchItems();
  };

  const handleEdit = async (id: string): Promise<void> => {
    const editValue = prompt('Enter the new value');
    if (!editValue?.trim()) return;

    await updateDoc(doc(db, 'items', id), {
      inputText: editValue
    });

    await fetchItems();
  };

  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 gap-6">
      <h1 className="text-2xl font-bold">NextJS Firebase CRUD</h1>

      <div className="flex gap-2">
        <input
          type="text"
          className="border-2 p-2"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Escribe algo..."
        />
        <button
          className="border p-2 bg-blue-500 text-white"
          onClick={handleAdd}
        >
          Agregar
        </button>
      </div>

      <ul className="w-full max-w-md">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center border p-2 mb-2"
          >
            <span>{item.inputText}</span>

            <div className="flex gap-2">
              <button
                className="p-2 bg-yellow-500 text-white"
                onClick={() => handleEdit(item.id)}
              >
                Edit
              </button>

              <button
                className="p-2 bg-red-500 text-white"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}*/
