import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { CheckCircle2 } from 'lucide-react';
import Input from '@components/ui/Input';
import Button from '@components/ui/Button';
import authService from '@api/services/authService';
import { ROUTES } from '@constants/routePaths';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email }) => {
    setIsLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err.message || 'Could not send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
        <h1 className="mt-4 text-2xl font-extrabold text-secondary">Check your inbox</h1>
        <p className="mt-2 text-sm text-secondary/60">We've sent password reset instructions to your email.</p>
        <Link to={ROUTES.LOGIN} className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
          Back to sign in
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-extrabold text-secondary">Forgot password?</h1>
      <p className="mt-1.5 text-sm text-secondary/60">Enter your email and we'll send you reset instructions.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>Send reset link</Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary/60">
        <Link to={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">Back to sign in</Link>
      </p>
    </motion.div>
  );
}
