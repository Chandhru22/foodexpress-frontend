import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Plus, MapPin, CheckCircle2 } from 'lucide-react';

import { fetchAddresses, createAddress } from '@redux/slices/addressesSlice';
import { setSelectedAddress } from '@redux/slices/checkoutSlice';
import Input from '@components/ui/Input';
import Button from '@components/ui/Button';
import ErrorState from '@components/common/ErrorState';
import Skeleton from 'react-loading-skeleton';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

export default function CheckoutAddressPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { list: addresses, status, error } = useSelector((state) => state.addresses);
  const selectedAddressId = useSelector((state) => state.checkout.selectedAddressId);
  const isLoading = status === 'loading' || status === 'idle';

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    dispatch(fetchAddresses());
  }, [dispatch]);

  // Auto-select the default (or first) address once addresses load, if nothing chosen yet
  useEffect(() => {
    if (!selectedAddressId && addresses.length > 0) {
      const defaultAddress = addresses.find((a) => a.is_default) || addresses[0];
      dispatch(setSelectedAddress(defaultAddress.id));
    }
  }, [addresses, selectedAddressId, dispatch]);

  const onAddAddress = async (values) => {
    setIsSaving(true);
    try {
      const result = await dispatch(createAddress(values));
      if (createAddress.fulfilled.match(result)) {
        toast.success('Address saved');
        dispatch(setSelectedAddress(result.payload.id));
        setIsAdding(false);
        reset();
      } else {
        toast.error(result.payload || 'Could not save address');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleContinue = () => {
    if (!selectedAddressId) {
      toast.error('Please select a delivery address');
      return;
    }
    navigate(ROUTES.CHECKOUT_PAYMENT);
  };

  return (
    <>
      <Helmet>
        <title>Checkout — Delivery Address — Food Express</title>
      </Helmet>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-secondary">Delivery Address</h1>
        <p className="mt-1 text-sm text-secondary/50">Choose where you'd like your order delivered.</p>

        <div className="mt-6 space-y-3">
          {isLoading && Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} height={90} borderRadius={16} />)}

          {status === 'failed' && (
            <ErrorState title="Couldn't load addresses" message={error} onRetry={() => dispatch(fetchAddresses())} />
          )}

          {!isLoading &&
            addresses.map((address) => (
              <button
                key={address.id}
                onClick={() => dispatch(setSelectedAddress(address.id))}
                className={cn(
                  'flex w-full items-start gap-3 rounded-2xl border-2 bg-white p-4 text-left transition',
                  selectedAddressId === address.id ? 'border-primary' : 'border-slate-100 hover:border-slate-200'
                )}
              >
                <div className={cn(
                  'mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                  selectedAddressId === address.id ? 'bg-primary-light text-primary' : 'bg-secondary/5 text-secondary/40'
                )}>
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-secondary">{address.full_name}</p>
                    <span className="rounded-full bg-secondary/5 px-2 py-0.5 text-[10px] font-semibold uppercase text-secondary/50">
                      {address.label}
                    </span>
                    {address.is_default && (
                      <span className="rounded-full bg-success-light px-2 py-0.5 text-[10px] font-semibold text-success">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-secondary/60">
                    {address.address_line1}{address.address_line2 && `, ${address.address_line2}`}, {address.city}, {address.state} {address.postal_code}
                  </p>
                  <p className="mt-1 text-xs text-secondary/40">{address.phone_number}</p>
                </div>
                {selectedAddressId === address.id && <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />}
              </button>
            ))}
        </div>

        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 py-4 text-sm font-semibold text-secondary/60 transition hover:border-primary hover:text-primary"
          >
            <Plus className="h-4 w-4" /> Add new address
          </button>
        ) : (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            onSubmit={handleSubmit(onAddAddress)}
            noValidate
            className="mt-4 space-y-3 rounded-2xl border border-slate-100 bg-white p-5"
          >
            <div className="grid grid-cols-2 gap-3">
              <Input label="Full name" error={errors.full_name?.message} {...register('full_name', { required: 'Required' })} />
              <Input label="Phone number" error={errors.phone_number?.message} {...register('phone_number', { required: 'Required' })} />
            </div>
            <Input label="Address line 1" error={errors.address_line1?.message} {...register('address_line1', { required: 'Required' })} />
            <Input label="Address line 2 (optional)" {...register('address_line2')} />
            <div className="grid grid-cols-3 gap-3">
              <Input label="City" error={errors.city?.message} {...register('city', { required: 'Required' })} />
              <Input label="State" error={errors.state?.message} {...register('state', { required: 'Required' })} />
              <Input label="Postal code" error={errors.postal_code?.message} {...register('postal_code', { required: 'Required' })} />
            </div>
            <div className="flex gap-2 pt-1">
              <Button type="submit" isLoading={isSaving}>Save address</Button>
              <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
            </div>
          </motion.form>
        )}

        <Button fullWidth className="mt-8" onClick={handleContinue}>
          Continue to Payment
        </Button>
      </div>
    </>
  );
}
