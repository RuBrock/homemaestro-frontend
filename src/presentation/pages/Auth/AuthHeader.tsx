import { Home } from 'lucide-react';

type Props = {
  isSignUp: boolean;
};

export function AuthHeader({ isSignUp }: Props) {
  return (
    <>
      <div className="flex items-center justify-center mb-8">
        <div className="bg-orange-500 p-3 rounded-2xl">
          <Home size={32} className="text-white" />
        </div>
      </div>

      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
        HomeMaestro
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
        {isSignUp ? 'Create your account' : 'Welcome back'}
      </p>
    </>
  );
}
