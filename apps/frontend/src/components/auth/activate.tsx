'use client';

import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AuthCard } from '@gitroom/frontend/components/auth/auth.card';
import { AuthField } from '@gitroom/frontend/components/auth/auth.field';

type ResendInputs = {
  email: string;
};

const COOLDOWN_SECONDS = 60;

export function Activate() {
  const fetch = useFetch();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const form = useForm<ResendInputs>();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const onSubmit: SubmitHandler<ResendInputs> = async (data) => {
    setLoading(true);
    try {
      const response = await fetch('/auth/resend-activation', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (result.success) {
        setSent(true);
        setCooldown(COOLDOWN_SECONDS);
      } else {
        form.setError('email', {
          message: result.message || 'The activation email could not be sent.',
        });
      }
    } catch (e) {
      form.setError('email', {
        message: 'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Activate Your Account"
      lead="Open the link in the activation email we sent you. If you did not receive it, we can send it again."
    >
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {sent && (
            <p className="afx-a-msg afx-a-msg--info">
              The activation email has been sent. Please check your inbox.
            </p>
          )}
          <AuthField
            name="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@afintrix.com"
          />
          <button
            type="submit"
            className="afx-a-btn"
            disabled={loading || cooldown > 0}
          >
            {cooldown > 0
              ? `You can send it again in ${cooldown}s`
              : 'Send the activation email again'}
          </button>
          <Link href="/auth/login" className="afx-a-back">
            Back to sign in
          </Link>
        </form>
      </FormProvider>
    </AuthCard>
  );
}
