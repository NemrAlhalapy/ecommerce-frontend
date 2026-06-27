import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Alert } from '../components/ui';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ، تأكد من البيانات المدخلة');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24 animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="w-12 h-12 rounded-full bg-ink flex items-center justify-center mx-auto mb-6">
          <LogIn size={18} strokeWidth={1.6} className="text-paper" />
        </div>
        <span className="eyebrow text-mist">مرحباً بعودتك</span>
        <h1 className="font-display text-4xl italic mt-2">تسجيل الدخول</h1>
      </div>

      {error && (
        <div className="mb-6">
          <Alert>{error}</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="البريد الإلكتروني"
          type="email"
          name="email"
          icon={Mail}
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />
        <Input
          label="كلمة المرور"
          type="password"
          name="password"
          icon={Lock}
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          icon={isSubmitting ? Loader2 : LogIn}
          className={`mt-4 ${isSubmitting ? '[&_svg]:animate-spin' : ''}`}
        >
          {isSubmitting ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
        </Button>
      </form>

      <p className="text-center text-sm text-mist mt-8">
        ليس لديك حساب؟{' '}
        <Link to="/register" className="text-ink underline">
          إنشاء حساب جديد
        </Link>
      </p>
    </div>
  );
}
