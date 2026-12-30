'use client';

import { InputHTMLAttributes, useState } from 'react';
import { useFormContext } from 'react-hook-form';

export const AuthField = ({
  name,
  label,
  type = 'text',
  ...rest
}: { name: string; label: string } & InputHTMLAttributes<HTMLInputElement>) => {
  const { register, formState } = useFormContext();
  const [shown, setShown] = useState(false);
  const error = formState.errors[name]?.message as string | undefined;
  const input = (
    <input
      id={name}
      type={shown ? 'text' : type}
      aria-invalid={!!error}
      {...rest}
      {...register(name)}
    />
  );
  return (
    <div className="afx-a-field">
      <label htmlFor={name}>{label}</label>
      {type === 'password' ? (
        <div className="afx-a-pw">
          {input}
          <button
            type="button"
            className="afx-a-toggle"
            aria-pressed={shown}
            aria-label={shown ? 'Hide password' : 'Show password'}
            title={shown ? 'Hide' : 'Show'}
            onClick={() => setShown(!shown)}
          />
        </div>
      ) : (
        input
      )}
      {!!error && (
        <p className="afx-a-msg afx-a-msg--error afx-a-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
