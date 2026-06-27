import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Cake, Lock, UserPlus, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Alert } from '../components/ui';

const initialForm = {
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  number_phone: '',
  age: '',
};

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError(null);
    setFieldErrors({});
    setIsSubmitting(true);
    try {
      await register({ ...form, age: Number(form.age) });
      navigate('/');
    } catch (err) {
      const responseErrors = err.response?.data?.errors;
      if (responseErrors) {
        const flattened = Object.fromEntries(
          Object.entries(responseErrors).map(([key, msgs]) => [key, msgs[0]])
        );
        setFieldErrors(flattened);
      } else {
        setGeneralError(err.response?.data?.message || 'حدث خطأ أثناء إنشاء الحساب');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24 animate-fade-in-up">
      <div className="text-center mb-12">
        <div className="w-12 h-12 rounded-full bg-ink flex items-center justify-center mx-auto mb-6">
          <UserPlus size={18} strokeWidth={1.6} className="text-paper" />
        </div>
        <span className="eyebrow text-mist">انضم إلينا</span>
        <h1 className="font-display text-4xl italic mt-2">إنشاء حساب</h1>
      </div>

      {generalError && (
        <div className="mb-6">
          <Alert>{generalError}</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="الاسم الكامل"
          name="name"
          icon={User}
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
          required
        />
        <Input
          label="البريد الإلكتروني"
          type="email"
          name="email"
          icon={Mail}
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          required
        />
        <Input
          label="رقم الهاتف"
          name="number_phone"
          icon={Phone}
          value={form.number_phone}
          onChange={handleChange}
          error={fieldErrors.number_phone}
          required
        />
        <Input
          label="العمر"
          type="number"
          name="age"
          icon={Cake}
          min="12"
          value={form.age}
          onChange={handleChange}
          error={fieldErrors.age}
          required
        />
        <Input
          label="كلمة المرور"
          type="password"
          name="password"
          icon={Lock}
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          required
        />
        <Input
          label="تأكيد كلمة المرور"
          type="password"
          name="password_confirmation"
          icon={Lock}
          value={form.password_confirmation}
          onChange={handleChange}
          required
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          icon={isSubmitting ? Loader2 : UserPlus}
          className={`mt-4 ${isSubmitting ? '[&_svg]:animate-spin' : ''}`}
        >
          {isSubmitting ? 'جارٍ الإنشاء...' : 'إنشاء الحساب'}
        </Button>
      </form>

      <p className="text-center text-sm text-mist mt-8">
        لديك حساب بالفعل؟{' '}
        <Link to="/login" className="text-ink underline">
          تسجيل الدخول
        </Link>
      </p>
    </div>
  );
}
