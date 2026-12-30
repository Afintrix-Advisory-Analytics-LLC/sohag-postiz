import { ReactNode } from 'react';

export const Copyright = () => (
  <footer className="afx-foot">
    Copyright &copy; 2026 Afintrix Advisory Analytics &middot; Powered by
    Afintrix
  </footer>
);

// Frame of the pages a visitor can open without signing in
export const PublicFrame = ({ children }: { children: ReactNode }) => (
  <div className="afx-pub">
    <header className="afx-pub-head">
      <a href="/">
        <img src="/afintrix/logo-full.png" width={110} alt="Afintrix" />
      </a>
    </header>
    <main className="afx-pub-body">{children}</main>
    <Copyright />
  </div>
);
