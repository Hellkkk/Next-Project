"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { InventoryItem } from "@/app/inventory/page";

interface InventoryListProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: string) => void;
}

export default function InventoryList({ items, onEdit, onDelete }: InventoryListProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getConservationColor = (estado: string) => {
    switch (estado.toLowerCase()) {
      case 'novo':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'excelente':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'bom':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'regular':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'ruim':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'necessita reparo':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <div className="w-8 h-8 bg-gray-300 rounded-sm"></div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Nenhum equipamento cadastrado
        </h3>
        <p className="text-gray-600">
          Adicione o primeiro equipamento usando o formulário ao lado.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto">
      {items.map((item) => (
        <Card key={item.id} className="border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg font-semibold text-gray-900">
                  {item.objeto} - {item.modelo}
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Bem Nº {item.numeroBem} • {item.categoria}
                </p>
              </div>
              <Badge 
                variant="outline" 
                className={`${getConservationColor(item.estadoConservacao)} border`}
              >
                {item.estadoConservacao}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="font-medium text-gray-700">Aquisição:</span>
                <span className="ml-2 text-gray-600">{formatDate(item.dataAquisicao)}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Valor:</span>
                <span className="ml-2 text-gray-600">{formatCurrency(item.valor)}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Setor:</span>
                <span className="ml-2 text-gray-600">{item.setorAlocado}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Responsável:</span>
                <span className="ml-2 text-gray-600">{item.responsavelOperador}</span>
              </div>
              
              {item.notaFiscal && (
                <div>
                  <span className="font-medium text-gray-700">NF:</span>
                  <span className="ml-2 text-gray-600">{item.notaFiscal}</span>
                </div>
              )}
              
              {item.dataEntrega && (
                <div>
                  <span className="font-medium text-gray-700">Entrega:</span>
                  <span className="ml-2 text-gray-600">{formatDate(item.dataEntrega)}</span>
                </div>
              )}
              
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">Manutenção:</span>
                <span className="ml-2 text-gray-600">
                  {item.manutencaoDada ? 'Sim' : 'Não'}
                </span>
              </div>
              
              {item.servicoRealizado && (
                <div className="md:col-span-2">
                  <span className="font-medium text-gray-700">Serviço:</span>
                  <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                    {item.servicoRealizado}
                  </p>
                </div>
              )}
            </div>
            
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(item)}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-none px-4 py-1 text-sm font-medium transition-all duration-200"
              >
                Editar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (window.confirm('Tem certeza que deseja excluir este equipamento?')) {
                    onDelete(item.id);
                  }
                }}
                className="border-red-300 text-red-700 hover:bg-red-50 rounded-none px-4 py-1 text-sm font-medium transition-all duration-200"
              >
                Excluir
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
