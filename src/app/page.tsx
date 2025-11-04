'use client';

import { useEffect, useState } from 'react';
import DataForm from '@/components/DataForm';
import DataList from '@/components/DataList';
import { getData, DataItem } from '@/lib/firestore';

export default function Home() {
  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<DataItem | null>(null);
  const [firebaseConfigured, setFirebaseConfigured] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getData();
      setData(result);
      setFirebaseConfigured(true);
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
      setFirebaseConfigured(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasFirebaseConfig = 
        process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
      
      if (!hasFirebaseConfig) {
        setFirebaseConfigured(false);
        setLoading(false);
        return;
      }
      
      fetchData();
    }
  }, []);

  const handleEdit = (item: DataItem) => {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  if (!firebaseConfigured) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-400 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-200 mb-4">
              ⚠️ Configuração do Firebase Necessária
            </h2>
            <div className="text-yellow-700 dark:text-yellow-300 space-y-3">
              <p className="font-semibold">Para usar este sistema, você precisa configurar o Firebase:</p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>Acesse <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Firebase Console</a></li>
                <li>Crie um novo projeto (ou use um existente)</li>
                <li>Vá em <strong>Project Settings → General</strong></li>
                <li>Em &quot;Your apps&quot;, clique em adicionar um <strong>Web App</strong></li>
                <li>Copie as credenciais do Firebase</li>
                <li>Crie um arquivo <code className="bg-yellow-200 dark:bg-yellow-800 px-2 py-1 rounded">.env.local</code> na raiz do projeto</li>
                <li>Copie o conteúdo de <code className="bg-yellow-200 dark:bg-yellow-800 px-2 py-1 rounded">.env.local.example</code> e preencha com suas credenciais</li>
                <li>No Firebase Console, vá em <strong>Firestore Database</strong> e crie um banco de dados</li>
                <li>Configure as regras de segurança (para teste, pode usar modo teste)</li>
                <li>Reinicie o servidor de desenvolvimento</li>
              </ol>
              <div className="mt-4 p-4 bg-yellow-100 dark:bg-yellow-800 rounded">
                <p className="font-semibold mb-2">Exemplo de .env.local:</p>
                <pre className="text-sm overflow-x-auto">
{`NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Sistema de Cadastro
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Dados salvos em tempo real no Firebase Cloud
          </p>
        </header>

        <DataForm 
          onSuccess={fetchData} 
          editData={editingItem}
          onCancelEdit={handleCancelEdit}
        />

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Carregando dados...</p>
          </div>
        ) : (
          <DataList 
            data={data} 
            onRefresh={fetchData}
            onEdit={handleEdit}
          />
        )}

        <footer className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>Sistema desenvolvido com Next.js, React, TypeScript e Firebase</p>
          <p className="mt-2">Todos os dados são armazenados de forma segura na nuvem</p>
        </footer>
      </div>
    </div>
  );
}
