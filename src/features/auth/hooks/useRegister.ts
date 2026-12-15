import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { registerAccount, requestVerificationCode } from '@/features/auth/services/authService';
import type { AccountRole } from '@/features/auth/types/AccountRole';
import { registerSchema, type RegisterValues } from '@/features/auth/utils/registerSchema';
import { apiErrorMessage } from '@/shared/services';

export function useRegister() {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: 'María Fernanda Quispe',
      district: 'Santiago de Surco',
      phone: '987654321',
      code: '482',
    },
  });
  const [role, setRole] = useState<AccountRole>('hire');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = () =>
    new Promise<boolean>((resolve) => {
      form.handleSubmit(
        async (values) => {
          setIsSubmitting(true);
          setError(null);
          try {
            await registerAccount({ role, ...values });
            resolve(true);
          } catch (caught) {
            setError(apiErrorMessage(caught));
            resolve(false);
          } finally {
            setIsSubmitting(false);
          }
        },
        () => resolve(false),
      )();
    });

  const resendCode = async () => {
    setError(null);
    try {
      await requestVerificationCode({ phone: form.getValues('phone') });
      setNotice('Te reenviamos el código por SMS.');
    } catch (caught) {
      setNotice(null);
      setError(apiErrorMessage(caught));
    }
  };

  return { form, role, setRole, submit, isSubmitting, notice, error, resendCode };
}
