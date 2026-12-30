import { ReactNode } from 'react';

export const AuthCard = ({
  title,
  text,
  lead,
  notice,
  children,
}: {
  title: string;
  text?: string;
  lead?: string;
  notice?: string;
  children?: ReactNode;
}) => (
  <>
    <div className="afx-a-intro">
      <h1>{title}</h1>
      {!!text && <p>{text}</p>}
    </div>
    <div className="afx-a-card">
      {!!lead && <p className="afx-a-lead">{lead}</p>}
      {!!notice && <p className="afx-a-notice">{notice}</p>}
      {!!children && (
        <div className={lead ? 'afx-a-form' : undefined}>{children}</div>
      )}
    </div>
  </>
);
