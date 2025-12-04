'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface LoginFormProps {
  onRoleChange: (role: 'customer' | 'corporate') => void;
  selectedRole: 'customer' | 'corporate';
}

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

const LoginForm = ({ onRoleChange, selectedRole }: LoginFormProps) => {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [requiresMFA, setRequiresMFA] = useState(false);
  const [mfaCode, setMfaCode] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockCredentials = {
    customer: {
      email: 'customer@hawkins.com',
      password: 'Customer@123',
      mfaCode: '123456',
    },
    corporate: {
      email: 'analyst@hawkins.com',
      password: 'Corporate@456',
      mfaCode: '789012',
    },
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, general: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: FormErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const credentials = mockCredentials[selectedRole];
      
      if (formData.email === credentials.email && formData.password === credentials.password) {
        setRequiresMFA(true);
        setIsLoading(false);
      } else {
        setErrors({
          general: `Invalid credentials. Use ${credentials.email} / ${credentials.password}`,
        });
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleMFASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const credentials = mockCredentials[selectedRole];
      
      if (mfaCode === credentials.mfaCode) {
        if (isHydrated && typeof window !== 'undefined') {
          localStorage.setItem('userRole', selectedRole);
          localStorage.setItem('isAuthenticated', 'true');
        }
        
        const redirectPath = selectedRole === 'customer' ? '/customer-dashboard' : '/corporate-dashboard';
        router.push(redirectPath);
      } else {
        setErrors({
          general: `Invalid MFA code. Use ${credentials.mfaCode}`,
        });
        setIsLoading(false);
      }
    }, 800);
  };

  if (!isHydrated) {
    return (
      <div className="w-full max-w-md mx-auto p-8 bg-card rounded-lg shadow-md">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-muted rounded"></div>
          <div className="h-10 bg-muted rounded"></div>
          <div className="h-10 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  if (requiresMFA) {
    return (
      <div className="w-full max-w-md mx-auto p-8 bg-card rounded-lg shadow-md border border-border">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Icon name="ShieldCheckIcon" size={32} className="text-primary" variant="solid" />
          </div>
          <h2 className="text-2xl font-semibold text-text-primary mb-2">Two-Factor Authentication</h2>
          <p className="text-sm text-text-secondary">Enter the 6-digit code from your authenticator app</p>
        </div>

        <form onSubmit={handleMFASubmit} className="space-y-4">
          <div>
            <label htmlFor="mfaCode" className="block text-sm font-medium text-text-primary mb-2">
              Authentication Code
            </label>
            <input
              id="mfaCode"
              type="text"
              maxLength={6}
              value={mfaCode}
              onChange={(e) => {
                setMfaCode(e.target.value.replace(/\D/g, ''));
                setErrors({});
              }}
              className="w-full px-4 py-3 text-center text-2xl tracking-widest border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
              placeholder="000000"
              autoComplete="off"
            />
          </div>

          {errors.general && (
            <div className="flex items-start gap-2 p-3 bg-error/10 border border-error/20 rounded-md">
              <Icon name="ExclamationCircleIcon" size={20} className="text-error flex-shrink-0 mt-0.5" variant="solid" />
              <p className="text-sm text-error">{errors.general}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || mfaCode.length !== 6}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
          >
            {isLoading ? (
              <>
                <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <Icon name="CheckCircleIcon" size={20} variant="solid" />
                <span>Verify & Sign In</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setRequiresMFA(false);
              setMfaCode('');
              setErrors({});
            }}
            className="w-full text-sm text-text-secondary hover:text-text-primary transition-smooth"
          >
            Back to login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-card rounded-lg shadow-md border border-border">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-md mb-4">
          <Icon name="ShieldCheckIcon" size={32} className="text-primary-foreground" variant="solid" />
        </div>
        <h1 className="text-3xl font-semibold text-text-primary mb-2">Welcome Back</h1>
        <p className="text-sm text-text-secondary">Sign in to access your fraud detection dashboard</p>
      </div>

      <div className="flex gap-2 p-1 bg-muted rounded-md mb-6">
        <button
          type="button"
          onClick={() => onRoleChange('customer')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-medium text-sm transition-smooth ${
            selectedRole === 'customer' ?'bg-primary text-primary-foreground shadow-sm' :'text-text-primary hover:bg-background'
          }`}
        >
          <Icon name="UserIcon" size={18} variant={selectedRole === 'customer' ? 'solid' : 'outline'} />
          <span>Customer</span>
        </button>
        <button
          type="button"
          onClick={() => onRoleChange('corporate')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-medium text-sm transition-smooth ${
            selectedRole === 'corporate' ?'bg-primary text-primary-foreground shadow-sm' :'text-text-primary hover:bg-background'
          }`}
        >
          <Icon name="BuildingOfficeIcon" size={18} variant={selectedRole === 'corporate' ? 'solid' : 'outline'} />
          <span>Corporate</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon name="EnvelopeIcon" size={20} className="text-text-secondary" />
            </div>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground ${
                errors.email ? 'border-error' : 'border-input'
              }`}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={16} />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon name="LockClosedIcon" size={20} className="text-text-secondary" />
            </div>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className={`w-full pl-10 pr-12 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground ${
                errors.password ? 'border-error' : 'border-input'
              }`}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-secondary hover:text-text-primary"
            >
              <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={20} />
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={16} />
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
              className="w-4 h-4 text-primary border-input rounded focus:ring-2 focus:ring-ring"
            />
            <span className="text-sm text-text-primary">Remember me</span>
          </label>
          <button
            type="button"
            className="text-sm text-primary hover:text-primary/80 font-medium transition-smooth"
          >
            Forgot password?
          </button>
        </div>

        {errors.general && (
          <div className="flex items-start gap-2 p-3 bg-error/10 border border-error/20 rounded-md">
            <Icon name="ExclamationCircleIcon" size={20} className="text-error flex-shrink-0 mt-0.5" variant="solid" />
            <p className="text-sm text-error">{errors.general}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
        >
          {isLoading ? (
            <>
              <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <Icon name="ArrowRightOnRectangleIcon" size={20} variant="solid" />
              <span>Sign In</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-text-secondary">
          Don&apos;t have an account?{' '}
          <button className="text-primary hover:text-primary/80 font-medium transition-smooth">
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;