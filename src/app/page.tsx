"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Sistema de Gestão
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/inventory" className="text-gray-600 hover:text-gray-900 transition-colors">
                Estoque
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Gestão de Estoque
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Sistema moderno e eficiente para controle de equipamentos internos da empresa
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/inventory">
              <Button 
                size="lg" 
                className="bg-black text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium rounded-none transition-all duration-300"
              >
                Acessar Estoque
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full mx-auto mb-6 flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Controle Completo
            </h3>
            <p className="text-gray-600">
              Gerencie todos os equipamentos com informações detalhadas de aquisição, manutenção e responsáveis
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full mx-auto mb-6 flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Interface Moderna
            </h3>
            <p className="text-gray-600">
              Design limpo e intuitivo inspirado nas melhores práticas de UX/UI modernas
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full mx-auto mb-6 flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Gestão Eficiente
            </h3>
            <p className="text-gray-600">
              Acompanhe o estado de conservação, setores alocados e histórico de manutenções
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
