import React, { useState } from 'react';
import { 
  Database, 
  ShieldCheck, 
  Table, 
  Key, 
  Layers, 
  Lock, 
  CheckCircle,
  HardDrive,
  Cpu,
  FileCode
} from 'lucide-react';
import { SchemaEntity, Language } from '../types';
import { schemaEntities } from '../data/mockCrmData';
import { getTranslation } from '../i18n';

interface SchemaViewProps {
  language: Language;
}

export const SchemaView: React.FC<SchemaViewProps> = ({ language }) => {
  const t = getTranslation(language);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string>(schemaEntities[0].id);

  const activeSchema = schemaEntities.find((s) => s.id === selectedSchemaId) || schemaEntities[0];
  const totalFields = schemaEntities.reduce((acc, s) => acc + s.fields.length, 0);

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-4 md:p-6 space-y-6 pb-20 md:pb-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#3B82F6]/10 to-transparent pointer-events-none" />
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#3B82F6]/20 text-[#60A5FA] text-[10px] font-mono font-bold rounded border border-[#3B82F6]/30 uppercase">
              {t.schema.securityStatus}
            </span>
            <span className="w-2 h-2 bg-[#3B82F6] rounded-full animate-ping" />
          </div>
          <h1 className="text-lg md:text-xl font-mono font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-[#3B82F6]" />
            <span>{t.schema.title}</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono">{t.schema.subtitle}</p>
        </div>
      </div>

      {/* Overview Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{t.schema.totalTables}</div>
            <div className="text-2xl font-bold text-white mt-0.5">{schemaEntities.length} Entidades</div>
          </div>
          <Table className="w-6 h-6 text-[#3B82F6]" />
        </div>

        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Total de Campos Tipados</div>
            <div className="text-2xl font-bold text-white mt-0.5">{totalFields} Atributos</div>
          </div>
          <Layers className="w-6 h-6 text-[#FF6B00]" />
        </div>

        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Camada de Segurança</div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">RLS & Token Validated</div>
          </div>
          <Lock className="w-6 h-6 text-emerald-400" />
        </div>
      </div>

      {/* Schema Detail Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Entity List */}
        <div className="space-y-3 font-mono">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
            Entidades no Banco de Dados
          </span>

          {schemaEntities.map((entity) => {
            const isSelected = entity.id === selectedSchemaId;
            return (
              <button
                key={entity.id}
                onClick={() => setSelectedSchemaId(entity.id)}
                className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#3B82F6]/15 border-[#3B82F6] shadow-lg shadow-[#3B82F6]/10'
                    : 'bg-[#0D0F14] border-[#1E2230] hover:bg-[#141722]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {entity.name}
                  </span>
                  <span className="text-[10px] text-slate-500 bg-[#1E2230] px-1.5 py-0.5 rounded">
                    {entity.rowCount} registros
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {entity.tableName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Schema Inspector Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-4 font-mono">
            {/* Entity Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#1E2230] pb-3 gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">{activeSchema.name}</h3>
                <span className="text-xs text-[#FF6B00] font-bold">Tabela: {activeSchema.tableName}</span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm">{activeSchema.description}</p>
            </div>

            {/* Fields Table */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                {t.schema.fieldsHeader}
              </span>

              <div className="overflow-x-auto border border-[#1E2230] rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141722] border-b border-[#1E2230] text-slate-400 uppercase">
                    <tr>
                      <th className="p-2.5">Atributo</th>
                      <th className="p-2.5">Tipo de Dado</th>
                      <th className="p-2.5">Chaves</th>
                      <th className="p-2.5">Descrição do Campo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2230]">
                    {activeSchema.fields.map((field, idx) => (
                      <tr key={idx} className="hover:bg-[#141722]/50">
                        <td className="p-2.5 font-bold text-white">{field.name}</td>
                        <td className="p-2.5 text-blue-400">{field.type}</td>
                        <td className="p-2.5">
                          {field.isPrimary && (
                            <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded text-[9px] font-bold mr-1">
                              PK
                            </span>
                          )}
                          {field.isForeign && (
                            <span className="px-1.5 py-0.5 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded text-[9px] font-bold">
                              FK
                            </span>
                          )}
                          {!field.isPrimary && !field.isForeign && (
                            <span className="text-slate-600">-</span>
                          )}
                        </td>
                        <td className="p-2.5 text-slate-400">{field.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Security Rules Code Display */}
            <div className="p-4 bg-[#141722] border border-[#1E2230] rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase">
                <Lock className="w-3.5 h-3.5" />
                <span>{t.schema.securityRuleTitle}</span>
              </div>
              <pre className="p-3 bg-[#090A0F] border border-[#1E2230] rounded text-[11px] text-slate-300 overflow-x-auto whitespace-pre-wrap font-mono">
                {activeSchema.securityRule}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
