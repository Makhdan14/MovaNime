import React from 'react';
import { Modal } from '../ui/Modal';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthForms } from './AuthForms';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'user' | 'admin';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'user'
}) => {
  const navigate = useNavigate();

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <div className="text-center mb-6">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center shadow-neon-violet mb-3">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-xl font-bold text-white tracking-wide">
          Masuk ke <span className="text-purple-400">MovaNime</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Simpan riwayat baca, beri komentar chapter, dan sinkronkan bookmark.
        </p>
      </div>

      <AuthForms
        defaultTab={defaultTab}
        onUserSuccess={onClose}
        onAdminSuccess={() => {
          onClose();
          navigate('/admin');
        }}
      />
    </Modal>
  );
};
