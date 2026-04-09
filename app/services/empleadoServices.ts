import { db } from "../../firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc
} from "firebase/firestore";
import { Empleado } from "../types/empleado";

const col = collection(db, "empleados");

export const getEmpleados = async (): Promise<Empleado[]> => {
  const snapshot = await getDocs(col);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Empleado, "id">)
  }));
};

export const addEmpleado = async (data: Omit<Empleado, "id">) => {
  await addDoc(col, data);
};

export const deleteEmpleado = async (id: string) => {
  await deleteDoc(doc(db, "empleados", id));
};

export const updateEmpleado = async (id: string, data: Partial<Empleado>) => {
  await updateDoc(doc(db, "empleados", id), data);
};