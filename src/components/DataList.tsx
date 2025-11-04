'use client';

import { DataItem, deleteData } from '@/lib/firestore';
import { useState } from 'react';

interface DataListProps {
  data: DataItem[];
  onRefresh: () => void;
  onEdit: (item: DataItem) => void;
}

export default function DataList({ data, onRefresh, onEdit }: DataListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este registro?')) return;

    setDeletingId(id);
    const result = await deleteData(id);
    
    if (result.success) {
      onRefresh();
    } else {
      alert('Erro ao excluir registro.');
    }
    setDeletingId(null);
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Data não disponível';
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Nenhum registro encontrado. Adicione o primeiro cadastro acima!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Registros Salvos ({data.length})
      </h2>
      
      {data.map((item) => (
        <div
          key={item.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {item.nome}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                <span className="font-medium">E-mail:</span> {item.email}
              </p>
              <p className="text-gray-700 dark:text-gray-200 mb-3">
                <span className="font-medium">Mensagem:</span> {item.mensagem}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Cadastrado em: {formatDate(item.createdAt)}
              </p>
            </div>

            <div className="flex md:flex-col gap-2">
              <button
                onClick={() => onEdit(item)}
                className="flex-1 md:flex-none px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition duration-200"
              >
                Editar
              </button>
              <button
                onClick={() => item.id && handleDelete(item.id)}
                disabled={deletingId === item.id}
                className="flex-1 md:flex-none px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingId === item.id ? 'Excluindo...' : 'Excluir'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
