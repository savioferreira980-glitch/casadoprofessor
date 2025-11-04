'use client';

import { useState, FormEvent } from 'react';
import { addData, updateData, DataItem } from '@/lib/firestore';

interface DataFormProps {
  onSuccess: () => void;
  editData?: DataItem | null;
  onCancelEdit?: () => void;
}

export default function DataForm({ onSuccess, editData, onCancelEdit }: DataFormProps) {
  const [nome, setNome] = useState(editData?.nome || '');
  const [email, setEmail] = useState(editData?.email || '');
  const [mensagem, setMensagem] = useState(editData?.mensagem || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      let result;
      
      if (editData?.id) {
        result = await updateData(editData.id, { nome, email, mensagem });
        setMessage(result.success ? 'Dados atualizados com sucesso!' : 'Erro ao atualizar dados.');
      } else {
        result = await addData({ nome, email, mensagem });
        setMessage(result.success ? 'Dados salvos com sucesso!' : 'Erro ao salvar dados.');
      }

      if (result.success) {
        setNome('');
        setEmail('');
        setMensagem('');
        onSuccess();
        if (onCancelEdit) onCancelEdit();
      }
    } catch (error) {
      setMessage('Erro ao processar dados.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        {editData ? 'Editar Cadastro' : 'Novo Cadastro'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nome Completo
          </label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            placeholder="Digite seu nome"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            E-mail
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Mensagem
          </label>
          <textarea
            id="mensagem"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            required
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
            placeholder="Digite sua mensagem"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processando...' : editData ? 'Atualizar' : 'Salvar'}
          </button>
          
          {editData && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-6 py-3 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-lg transition duration-200"
            >
              Cancelar
            </button>
          )}
        </div>

        {message && (
          <div className={`p-4 rounded-lg ${message.includes('sucesso') ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
