"use client";

import { useState } from "react";
import InventoryForm from "@/components/InventoryForm";
import InventoryList from "@/components/InventoryList";

export interface InventoryItem {
  id: string;
  numeroBem: string;
  categoria: string;
  objeto: string;
  modelo: string;
  dataAquisicao: string;
  notaFiscal: string;
  valor: number;
  estadoConservacao: string;
  setorAlocado: string;
  responsavelOperador: string;
  dataEntrega: string;
  manutencaoDada: boolean;
  servicoRealizado: string;
}

export default function InventoryPage() {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  const handleAddItem = (item: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Date.now().toString(),
    };
    setInventoryItems(prev => [...prev, newItem]);
  };

  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
  };

  const handleUpdateItem = (updatedItem: Omit<InventoryItem, 'id'>) => {
    if (editingItem) {
      setInventoryItems(prev =>
        prev.map(item =>
          item.id === editingItem.id
            ? { ...updatedItem, id: editingItem.id }
            : item
        )
      );
      setEditingItem(null);
    }
  };

  const handleDeleteItem = (id: string) => {
    setInventoryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Gestão de Estoque
              </h1>
            </div>
            <nav className="flex space-x-8">
              <a href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Início
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Controle de Equipamentos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Gerencie todos os equipamentos internos da empresa com controle completo de aquisição, manutenção e responsabilidade
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {editingItem ? 'Editar Equipamento' : 'Adicionar Equipamento'}
            </h2>
            <InventoryForm
              onSubmit={editingItem ? handleUpdateItem : handleAddItem}
              initialData={editingItem}
              onCancel={editingItem ? handleCancelEdit : undefined}
            />
          </div>

          {/* List Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Lista de Equipamentos
            </h2>
            <InventoryList
              items={inventoryItems}
              onEdit={handleEditItem}
              onDelete={handleDeleteItem}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
