import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import Input from '@components/ui/Input';
import Button from '@components/ui/Button';
import { loginUser, clearAuthError } from '@redux/slices/authSlice';
import { ROUTES } from '@constants/routePaths';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const status = useSelector((state) => state.auth.status);
  const isLoading = status === 'loading';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (formValues) => {
    dispatch(clearAuthError());
    const result = await dispatch(loginUser({ email: formValues.email, password: formValues.password }));

    if (loginUser.fulfilled.match(result)) {
      toast.success('Welcome back!');
      const redirectTo = location.state?.from?.pathname || ROUTES.HOME;
      navigate(redirectTo, { replace: true });
    } else {
      toast.error(result.payload || 'Invalid email or password');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-2xl font-extrabold text-secondary">Welcome back</h1>
      <p className="mt-1.5 text-sm text-secondary/60">Sign in to continue ordering.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
          })}
        />

        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password', { required: 'Password is required' })}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-secondary/70">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/30" {...register('rememberMe')} />
            Remember me
          </label>
          <Link to={ROUTES.FORGOT_PASSWORD} className="font-medium text-accent hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary/60">
        New to Food Express?{' '}
        <Link to={ROUTES.REGISTER} className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </motion.div>
  );
}
