import React from 'react';
import { CONTEXT_DATA, ManufacturingData } from '../types';
import { FileText, Database, ShieldCheck } from 'lucide-react';

const DocumentViewer: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-white border-r border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center space-x-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Secure Context</h2>
        </div>
        <h1 className="text-xl font-bold text-slate-800">Reference Document</h1>
        <p className="text-sm text-slate-500 mt-1">
          The AI has read-only access to the following extracted data.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm mb-6">
          <div className="flex items-center p-3 border-b border-slate-100 bg-slate-50">
            <FileText className="w-4 h-4 text-slate-400 mr-2" />
            <span className="text-xs font-medium text-slate-500">source_file_ocr.txt</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Company Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Item Manufactured</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount (KG)</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Years Active</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {CONTEXT_DATA.map((row: ManufacturingData, idx: number) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{row.companyName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{row.itemManufactured}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 text-right">{row.amountKg.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 text-right">{row.yearsManufacturing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg bg-blue-50 border border-blue-100 p-4">
          <div className="flex">
            <Database className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-blue-900">System Constraints Active</h3>
              <p className="mt-1 text-xs text-blue-700">
                This RAG agent is strictly bound to the data shown above. It will not use external knowledge or hallucinate facts not present in this document.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;