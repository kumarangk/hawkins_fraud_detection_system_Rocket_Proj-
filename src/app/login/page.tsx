import type { Metadata } from 'next';
import LoginInteractive from './components/LoginInteractive';

export const metadata: Metadata = {
  title: 'Login - Hawkins Fraud Detection System',
  description: 'Secure authentication portal for customers and corporate users to access the Hawkins fraud detection platform with multi-factor authentication and role-based access control.',
};

export default function LoginPage() {
  return <LoginInteractive />;
}