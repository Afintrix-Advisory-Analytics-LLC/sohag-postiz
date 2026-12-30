'use client';

import { useForm, SubmitHandler, FormProvider } from 'react-hook-form';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { LoginUserDto } from '@gitroom/nestjs-libraries/dtos/auth/login.user.dto';
import { OauthProvider } from '@gitroom/frontend/components/auth/providers/oauth.provider';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { AuthCard } from '@gitroom/frontend/components/auth/auth.card';
import { AuthField } from '@gitroom/frontend/components/auth/auth.field';
type Inputs = {
  email: string;
  password: string;
  providerToken: '';
  provider: 'LOCAL';
};
export function Login() {
  const [loading, setLoading] = useState(false);
  const [notActivated, setNotActivated] = useState(false);
  const { genericOauth } = useVariables();
  const resolver = useMemo(() => {
    return classValidatorResolver(LoginUserDto);
  }, []);
  const form = useForm<Inputs>({
    resolver,
    defaultValues: {
      providerToken: '',
      provider: 'LOCAL',
    },
  });
  const fetchData = useFetch();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    setNotActivated(false);
    const login = await fetchData('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        ...data,
        provider: 'LOCAL',
      }),
    });
    if (login.status === 400) {
      const errorMessage = await login.text();
      if (errorMessage === 'User is not activated') {
        setNotActivated(true);
      } else {
        form.setError('password', {
          message:
            errorMessage === 'Invalid user name or password'
              ? 'The username or password is incorrect.'
              : errorMessage,
        });
      }
      setLoading(false);
    }
  };
  return (
    <AuthCard
      title="Welcome back."
      text="Sign in to your Afintrix workspace."
      lead="Access your Social Media Management and Publishing."
      notice="Authorized Afintrix users only."
    >
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {notActivated && (
            <p className="afx-a-msg afx-a-msg--info">
              Your account is not activated yet. Check your email for the
              activation link.{' '}
              <Link href="/auth/activate">Send the link again</Link>
            </p>
          )}
          <AuthField
            name="email"
            label="Username"
            type="email"
            autoComplete="username"
            placeholder="name@afintrix.com"
          />
          <AuthField
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
          />
          <div className="afx-a-row">
            <Link href="/auth/forgot">Forgot password?</Link>
          </div>
          <button type="submit" className="afx-a-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          {genericOauth && (
            <>
              <div className="afx-a-or">or</div>
              <div className="flex mt-[12px]">
                <OauthProvider />
              </div>
            </>
          )}
        </form>
      </FormProvider>
    </AuthCard>
  );
}
