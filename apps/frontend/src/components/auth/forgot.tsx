'use client';

import { useForm, SubmitHandler, FormProvider } from 'react-hook-form';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { ForgotPasswordDto } from '@gitroom/nestjs-libraries/dtos/auth/forgot.password.dto';
import { AuthCard } from '@gitroom/frontend/components/auth/auth.card';
import { AuthField } from '@gitroom/frontend/components/auth/auth.field';
type Inputs = {
  email: string;
};
export function Forgot() {
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState(false);
  const resolver = useMemo(() => {
    return classValidatorResolver(ForgotPasswordDto);
  }, []);
  const form = useForm<Inputs>({
    resolver,
  });
  const fetchData = useFetch();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    await fetchData('/auth/forgot', {
      method: 'POST',
      body: JSON.stringify({
        ...data,
        provider: 'LOCAL',
      }),
    });
    setState(true);
    setLoading(false);
  };
  return (
    <AuthCard
      title="Reset Your Password"
      lead={
        state
          ? 'If an account uses this email, we have sent a link to reset the password. The link expires in 20 minutes.'
          : 'Enter your email. We will send a reset link to the email address on your account.'
      }
    >
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {!state && (
            <>
              <AuthField
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="name@afintrix.com"
              />
              <button type="submit" className="afx-a-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send reset link'}
              </button>
            </>
          )}
          <Link href="/auth/login" className="afx-a-back">
            Back to sign in
          </Link>
        </form>
      </FormProvider>
    </AuthCard>
  );
}
