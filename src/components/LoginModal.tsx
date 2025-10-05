import React from "react";

interface Props {
  onClose: () => void;
}

const LoginModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">🔑 Log In</h2>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
          />
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Log In
          </button>
        </form>
        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-600 hover:underline block mx-auto"
        >
          ❌ Close
        </button>
      </div>
    </div>
  );
};

export default LoginModal;
