import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useState } from 'react';
import Input from '@components/ui/Input';
import Button from '@components/ui/Button';
import authService from '@api/services/authService';
import { ROUTES } from '@constants/routePaths';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (values) => {
    setIsLoading(true);
    try {
      await authService.resetPassword({
        uid: searchParams.get('uid'),
        token: searchParams.get('token'),
        new_password: values.password,
      });
      toast.success('Password reset. Please sign in.');
      navigate(ROUTES.LOGIN);
    } catch (err) {
      toast.error(err.message || 'Reset link is invalid or expired');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-extrabold text-secondary">Set a new password</h1>
      <p className="mt-1.5 text-sm text-secondary/60">Choose a strong password you haven't used before.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
        <Input
          label="New password"
          type="password"
          error={errors.password?.message}
          {...register('password', { required: 'Required', minLength: { value: 8, message: 'At least 8 characters' } })}
        />
        <Input
          label="Confirm new password"
          type="password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', { required: 'Required', validate: (v) => v === password || 'Passwords do not match' })}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>Reset password</Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary/60">
        <Link to={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">Back to sign in</Link>
      </p>
    </motion.div>
  );
}
