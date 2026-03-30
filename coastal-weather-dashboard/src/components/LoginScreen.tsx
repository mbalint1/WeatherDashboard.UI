import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../auth/msalConfig';

export function LoginScreen() {
  const { instance } = useMsal();

  const handleLogin = () => {
    instance.loginPopup(loginRequest).catch(console.error);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Pine Point</h1>
        <p className="text-teal-400 text-lg mb-8">Coastal Weather Dashboard</p>
        <button
          onClick={handleLogin}
          className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Sign in with Microsoft
        </button>
      </div>
    </div>
  );
}
