import { useState } from 'react';
import { AuthHeader } from './AuthHeader';
import { AuthForm } from './AuthForm';

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
    
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md">
        <AuthHeader isSignUp={isSignUp} />
        <AuthForm isSignUp={isSignUp} setIsSignUp={setIsSignUp} />
      </div>
    </div>
  );
}
