import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  DocumentData
} from "firebase/firestore";
import { db } from "../../firebase";

type Item = {
  id: string;
  inputText: string;
};

export default function ItemsComponent() {
  const [inputText, setInputText] = useState<string>("");
  const [items, setItems] = useState<Item[]>([]);

  const fetchItems = async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "items"));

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

    await addDoc(collection(db, "items"), { inputText });
    setInputText("");
    await fetchItems();
  };

  const handleDelete = async (id: string): Promise<void> => {
    if (!id) return;

    await deleteDoc(doc(db, "items", id));
    await fetchItems();
  };

  const handleEdit = async (id: string): Promise<void> => {
    const editValue = prompt("Enter the new value");
    if (!editValue?.trim()) return;

    await updateDoc(doc(db, "items", id), {
      inputText: editValue
    });

    await fetchItems();
  };

  return null;
}