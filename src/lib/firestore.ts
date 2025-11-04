import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

export interface DataItem {
  id?: string;
  nome: string;
  email: string;
  mensagem: string;
  createdAt?: Timestamp;
}

const COLLECTION_NAME = 'cadastros';

export const addData = async (data: Omit<DataItem, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...data,
      createdAt: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Erro ao adicionar dados:', error);
    return { success: false, error };
  }
};

export const getData = async (): Promise<DataItem[]> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const data: DataItem[] = [];
    
    querySnapshot.forEach((doc) => {
      data.push({
        id: doc.id,
        ...doc.data(),
      } as DataItem);
    });
    
    return data;
  } catch (error) {
    console.error('Erro ao buscar dados:', error);
    return [];
  }
};

export const updateData = async (id: string, data: Partial<DataItem>) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, data);
    return { success: true };
  } catch (error) {
    console.error('Erro ao atualizar dados:', error);
    return { success: false, error };
  }
};

export const deleteData = async (id: string) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
    return { success: true };
  } catch (error) {
    console.error('Erro ao deletar dados:', error);
    return { success: false, error };
  }
};
