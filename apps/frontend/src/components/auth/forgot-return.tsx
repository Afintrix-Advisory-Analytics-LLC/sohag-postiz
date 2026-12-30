'use client';

import { useForm, SubmitHandler, FormProvider } from 'react-hook-form';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { ForgotReturnPasswordDto } from '@gitroom/nestjs-libraries/dtos/auth/forgot-return.password.dto';
import { AuthCard } from '@gitroom/frontend/components/auth/auth.card';
import { AuthField } from '@gitroom/frontend/components/auth/auth.field';
type Inputs = {
  password: string;
  repeatPassword: string;
  token: string;
};
export function ForgotReturn({ token }: { token: string }) {
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<'form' | 'done' | 'expired'>('form');
  const resolver = useMemo(() => {
    return classValidatorResolver(ForgotReturnPasswordDto);
  }, []);
  const form = useForm<Inputs>({
    resolver,
    mode: 'onChange',
    defaultValues: {
      token,
    },
  });
  const fetchData = useFetch();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    const { reset } = await (
      await fetchData('/auth/forgot-return', {
        method: 'POST',
        body: JSON.stringify({
          ...data,
        }),
      })
    ).json();
    setState(reset ? 'done' : 'expired');
    setLoading(false);
  };
  return (
    <AuthCard
      title="Set a New Password"
      lead={
        state === 'done'
          ? 'Your password has been changed. You can now sign in with it.'
          : state === 'expired'
          ? 'This reset link has expired. Request a new one to continue.'
          : undefined
      }
    >
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {state === 'form' && (
            <>
              <AuthField
                name="password"
                label="New Password"
                type="password"
                autoComplete="new-password"
                placeholder="Password"
              />
              <AuthField
                name="repeatPassword"
                label="Repeat Password"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat password"
              />
              <button type="submit" className="afx-a-btn" disabled={loading}>
                {loading ? 'Saving...' : 'Change password'}
              </button>
            </>
          )}
          {state === 'expired' && (
            <Link href="/auth/forgot" className="afx-a-back">
              Request a new link
            </Link>
          )}
          <Link href="/auth/login" className="afx-a-back">
            Back to sign in
          </Link>
        </form>
      </FormProvider>
    </AuthCard>
  );
}
