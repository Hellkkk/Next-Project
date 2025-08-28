"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import type { InventoryItem } from "@/app/inventory/page";

interface InventoryFormProps {
  onSubmit: (item: Omit<InventoryItem, 'id'>) => void;
  initialData?: InventoryItem | null;
  onCancel?: () => void;
}

const categorias = [
  "Eletrônico",
  "Mecânico",
  "Mobiliário",
  "Informática",
  "Veículo",
  "Ferramenta",
  "Outros"
];

const estadosConservacao = [
  "Novo",
  "Excelente",
  "Bom",
  "Regular",
  "Ruim",
  "Necessita Reparo"
];

export default function InventoryForm({ onSubmit, initialData, onCancel }: InventoryFormProps) {
  const [formData, setFormData] = useState({
    numeroBem: "",
    categoria: "",
    objeto: "",
    modelo: "",
    dataAquisicao: "",
    notaFiscal: "",
    valor: 0,
    estadoConservacao: "",
    setorAlocado: "",
    responsavelOperador: "",
    dataEntrega: "",
    manutencaoDada: false,
    servicoRealizado: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        numeroBem: initialData.numeroBem,
        categoria: initialData.categoria,
        objeto: initialData.objeto,
        modelo: initialData.modelo,
        dataAquisicao: initialData.dataAquisicao,
        notaFiscal: initialData.notaFiscal,
        valor: initialData.valor,
        estadoConservacao: initialData.estadoConservacao,
        setorAlocado: initialData.setorAlocado,
        responsavelOperador: initialData.responsavelOperador,
        dataEntrega: initialData.dataEntrega,
        manutencaoDada: initialData.manutencaoDada,
        servicoRealizado: initialData.servicoRealizado
      });
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.numeroBem.trim()) {
      newErrors.numeroBem = "Número do bem é obrigatório";
    }
    if (!formData.categoria) {
      newErrors.categoria = "Categoria é obrigatória";
    }
    if (!formData.objeto.trim()) {
      newErrors.objeto = "Objeto é obrigatório";
    }
    if (!formData.modelo.trim()) {
      newErrors.modelo = "Modelo é obrigatório";
    }
    if (!formData.dataAquisicao) {
      newErrors.dataAquisicao = "Data de aquisição é obrigatória";
    }
    if (!formData.estadoConservacao) {
      newErrors.estadoConservacao = "Estado de conservação é obrigatório";
    }
    if (!formData.setorAlocado.trim()) {
      newErrors.setorAlocado = "Setor alocado é obrigatório";
    }
    if (!formData.responsavelOperador.trim()) {
      newErrors.responsavelOperador = "Responsável/Operador é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        onSubmit(formData);
        if (!initialData) {
          // Reset form only if adding new item
          setFormData({
            numeroBem: "",
            categoria: "",
            objeto: "",
            modelo: "",
            dataAquisicao: "",
            notaFiscal: "",
            valor: 0,
            estadoConservacao: "",
            setorAlocado: "",
            responsavelOperador: "",
            dataEntrega: "",
            manutencaoDada: false,
            servicoRealizado: ""
          });
        }
        setErrors({});
      } catch (error) {
        console.error("Erro ao salvar equipamento:", error);
      }
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardContent className="p-0">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Número do Bem */}
            <div className="space-y-2">
              <Label htmlFor="numeroBem" className="text-sm font-medium text-gray-900">
                Nº do Bem *
              </Label>
              <Input
                id="numeroBem"
                value={formData.numeroBem}
                onChange={(e) => handleInputChange("numeroBem", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.numeroBem ? "border-red-500" : ""
                }`}
                placeholder="Ex: EQ001"
              />
              {errors.numeroBem && (
                <p className="text-sm text-red-600">{errors.numeroBem}</p>
              )}
            </div>

            {/* Categoria */}
            <div className="space-y-2">
              <Label htmlFor="categoria" className="text-sm font-medium text-gray-900">
                Categoria *
              </Label>
              <Select value={formData.categoria} onValueChange={(value) => handleInputChange("categoria", value)}>
                <SelectTrigger className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.categoria ? "border-red-500" : ""
                }`}>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((categoria) => (
                    <SelectItem key={categoria} value={categoria}>
                      {categoria}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoria && (
                <p className="text-sm text-red-600">{errors.categoria}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Objeto */}
            <div className="space-y-2">
              <Label htmlFor="objeto" className="text-sm font-medium text-gray-900">
                Objeto *
              </Label>
              <Input
                id="objeto"
                value={formData.objeto}
                onChange={(e) => handleInputChange("objeto", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.objeto ? "border-red-500" : ""
                }`}
                placeholder="Ex: Notebook"
              />
              {errors.objeto && (
                <p className="text-sm text-red-600">{errors.objeto}</p>
              )}
            </div>

            {/* Modelo */}
            <div className="space-y-2">
              <Label htmlFor="modelo" className="text-sm font-medium text-gray-900">
                Modelo *
              </Label>
              <Input
                id="modelo"
                value={formData.modelo}
                onChange={(e) => handleInputChange("modelo", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.modelo ? "border-red-500" : ""
                }`}
                placeholder="Ex: Dell Inspiron 15"
              />
              {errors.modelo && (
                <p className="text-sm text-red-600">{errors.modelo}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Data Aquisição */}
            <div className="space-y-2">
              <Label htmlFor="dataAquisicao" className="text-sm font-medium text-gray-900">
                Data Aquisição *
              </Label>
              <Input
                id="dataAquisicao"
                type="date"
                value={formData.dataAquisicao}
                onChange={(e) => handleInputChange("dataAquisicao", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.dataAquisicao ? "border-red-500" : ""
                }`}
              />
              {errors.dataAquisicao && (
                <p className="text-sm text-red-600">{errors.dataAquisicao}</p>
              )}
            </div>

            {/* Nota Fiscal */}
            <div className="space-y-2">
              <Label htmlFor="notaFiscal" className="text-sm font-medium text-gray-900">
                Nota Fiscal
              </Label>
              <Input
                id="notaFiscal"
                value={formData.notaFiscal}
                onChange={(e) => handleInputChange("notaFiscal", e.target.value)}
                className="rounded-none border-gray-300 focus:border-black focus:ring-black"
                placeholder="Ex: NF123456"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Valor */}
            <div className="space-y-2">
              <Label htmlFor="valor" className="text-sm font-medium text-gray-900">
                Valor (R$)
              </Label>
              <Input
                id="valor"
                type="number"
                step="0.01"
                min="0"
                value={formData.valor}
                onChange={(e) => handleInputChange("valor", parseFloat(e.target.value) || 0)}
                className="rounded-none border-gray-300 focus:border-black focus:ring-black"
                placeholder="0.00"
              />
            </div>

            {/* Estado de Conservação */}
            <div className="space-y-2">
              <Label htmlFor="estadoConservacao" className="text-sm font-medium text-gray-900">
                Estado de Conservação *
              </Label>
              <Select value={formData.estadoConservacao} onValueChange={(value) => handleInputChange("estadoConservacao", value)}>
                <SelectTrigger className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.estadoConservacao ? "border-red-500" : ""
                }`}>
                  <SelectValue placeholder="Selecione o estado" />
                </SelectTrigger>
                <SelectContent>
                  {estadosConservacao.map((estado) => (
                    <SelectItem key={estado} value={estado}>
                      {estado}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.estadoConservacao && (
                <p className="text-sm text-red-600">{errors.estadoConservacao}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Setor Alocado */}
            <div className="space-y-2">
              <Label htmlFor="setorAlocado" className="text-sm font-medium text-gray-900">
                Setor Alocado *
              </Label>
              <Input
                id="setorAlocado"
                value={formData.setorAlocado}
                onChange={(e) => handleInputChange("setorAlocado", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.setorAlocado ? "border-red-500" : ""
                }`}
                placeholder="Ex: TI, Administrativo, Produção"
              />
              {errors.setorAlocado && (
                <p className="text-sm text-red-600">{errors.setorAlocado}</p>
              )}
            </div>

            {/* Responsável/Operador */}
            <div className="space-y-2">
              <Label htmlFor="responsavelOperador" className="text-sm font-medium text-gray-900">
                Responsável/Operador *
              </Label>
              <Input
                id="responsavelOperador"
                value={formData.responsavelOperador}
                onChange={(e) => handleInputChange("responsavelOperador", e.target.value)}
                className={`rounded-none border-gray-300 focus:border-black focus:ring-black ${
                  errors.responsavelOperador ? "border-red-500" : ""
                }`}
                placeholder="Nome do responsável"
              />
              {errors.responsavelOperador && (
                <p className="text-sm text-red-600">{errors.responsavelOperador}</p>
              )}
            </div>
          </div>

          {/* Data Entrega */}
          <div className="space-y-2">
            <Label htmlFor="dataEntrega" className="text-sm font-medium text-gray-900">
              Data Entrega
            </Label>
            <Input
              id="dataEntrega"
              type="date"
              value={formData.dataEntrega}
              onChange={(e) => handleInputChange("dataEntrega", e.target.value)}
              className="rounded-none border-gray-300 focus:border-black focus:ring-black max-w-xs"
            />
          </div>

          {/* Manutenção Dada */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="manutencaoDada"
              checked={formData.manutencaoDada}
              onCheckedChange={(checked) => handleInputChange("manutencaoDada", checked)}
              className="rounded-none border-gray-300"
            />
            <Label htmlFor="manutencaoDada" className="text-sm font-medium text-gray-900">
              Manutenção Dada
            </Label>
          </div>

          {/* Serviço Realizado */}
          <div className="space-y-2">
            <Label htmlFor="servicoRealizado" className="text-sm font-medium text-gray-900">
              Serviço Realizado
            </Label>
            <Textarea
              id="servicoRealizado"
              value={formData.servicoRealizado}
              onChange={(e) => handleInputChange("servicoRealizado", e.target.value)}
              className="rounded-none border-gray-300 focus:border-black focus:ring-black min-h-[100px]"
              placeholder="Descreva os serviços realizados no equipamento..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              className="bg-black text-white hover:bg-gray-800 rounded-none px-8 py-2 font-medium transition-all duration-300"
            >
              {initialData ? 'Atualizar' : 'Adicionar'} Equipamento
            </Button>
            
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-none px-8 py-2 font-medium transition-all duration-300"
              >
                Cancelar
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
