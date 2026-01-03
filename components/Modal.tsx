import React, { useEffect, useState } from 'react';
import { Job } from '../types';

interface ModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
  onApplyEmail: () => void;
}

const Modal: React.FC<ModalProps> = ({ job, isOpen, onClose, onApply, onApplyEmail }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [panelVisible, setPanelVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
      setTimeout(() => setPanelVisible(true), 10);
    } else {
      setPanelVisible(false);
      setTimeout(() => {
        setIsVisible(false);
        document.body.style.overflow = 'auto';
      }, 300);
    }
  }, [isOpen]);

  if (!isVisible || !job) return null;

  return (
    <div className="fixed inset-0 z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 ${panelVisible ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onClose}
      ></div>

      <div className="fixed inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center pointer-events-none">
        <div 
          className={`bg-white md:rounded-lg rounded-t-2xl shadow-2xl w-full md:max-w-2xl md:mx-4 transform transition-transform duration-300 pointer-events-auto h-[85vh] md:h-auto md:max-h-[85vh] flex flex-col overflow-hidden border border-slate-200 ${
            panelVisible ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          {/* Mobile Drag Handle */}
          <div className="md:hidden w-full flex justify-center pt-3 pb-1 bg-white" onClick={onClose}>
            <div className="w-10 h-1 bg-slate-200 rounded-full"></div>
          </div>

          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-100 bg-white flex justify-between items-start sticky top-0 z-10">
            <div className="flex gap-3 pr-6">
              <div className="w-12 h-12 bg-slate-50 rounded border border-slate-200 flex items-center justify-center text-xl text-brand-700 shrink-0">
                <i className="fa-solid fa-building"></i>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800 leading-snug">{job.job_title}</h3>
                <p className="text-xs text-brand-700 font-medium mt-0.5">{job.company_name}</p>
              </div>
            </div>
            <button type="button" className="text-slate-400 hover:text-slate-600 transition" onClick={onClose}>
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          {/* Content */}
          <div className="px-5 py-4 overflow-y-auto custom-scrollbar flex-1 pb-24 md:pb-6 bg-white">
            <div className="space-y-5">
              <div>
                <h4 className="text-sm font-semibold text-slate-800 mb-2">CARA MELAMAR</h4>
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line text-justify">
                  {job.how_claim || 'Silakan pilih metode pelamaran di bawah ini (WhatsApp atau Email) untuk menghubungi perusahaan.'}
                </div>
              </div> 
              <div className="bg-amber-50 border border-amber-100 rounded p-3 text-xs text-amber-800 flex flex-col sm:flex-row justify-between gap-2">
                <span>
                  <i className="fa-regular fa-calendar mr-1.5"></i>
                  Deadline: <span className="font-semibold">{job.application_deadline || '-'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 border-t border-slate-200 p-4 flex flex-col sm:flex-row justify-end gap-3 sticky bottom-0">
            <button onClick={onClose} className="text-slate-600 px-4 py-2 rounded hover:bg-slate-200 font-medium text-xs transition order-3 sm:order-1 text-center">
              Tutup
            </button>
            <button onClick={onApplyEmail} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded font-medium text-xs transition shadow-sm flex items-center justify-center gap-2 order-2 sm:order-2">
              <i className="fa-regular fa-envelope text-sm"></i> Lamar via Email
            </button>
            <button onClick={onApply} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-medium text-xs transition shadow-sm flex items-center justify-center gap-2 order-1 sm:order-3">
              <i className="fa-brands fa-whatsapp text-sm"></i> Lamar via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;