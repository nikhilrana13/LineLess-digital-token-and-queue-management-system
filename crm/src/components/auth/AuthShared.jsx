import { Link } from 'react-router-dom';
import logo from '../../assets/brand/lineless-horizontal.svg';
import Button from '../ui/Button';

const queue = [
  { token: '25', label: 'Next' },
  { token: '26', label: 'Waiting' },
  { token: '27', label: 'Waiting' },
];

const QueuePanel = () => (
  <aside className="hidden flex-col justify-center bg-primary px-12 text-content-inverse lg:flex xl:px-20">
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-balance text-[32px] font-medium leading-10 tracking-tight">
        Everyone knows whose turn it is.
      </h2>
      <p className="mt-3 text-body text-content-inverse/70">
        Issue tokens, call the next customer and watch your queue move.
      </p>

      <div className="mt-12 border-t border-content-inverse/20" aria-hidden="true">
        <div className="flex items-center gap-5 border-b border-content-inverse/20 py-6">
          <span className="h-14 w-1 bg-accent" />
          <span className="text-token tabular-nums">24</span>
          <span className="ml-auto rounded-sm bg-accent px-2 py-1 text-label text-content">
            Serving
          </span>
        </div>
        {queue.map(({ token, label }) => (
          <div key={token} className="flex items-baseline justify-between border-b border-content-inverse/10 py-4 pl-6">
            <span className="text-section tabular-nums">{token}</span>
            <span className="text-small text-content-inverse/70">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </aside>
);

const AuthLayout = ({ title, subtitle, buttonLabel, footerText, footerLink, footerTo, onSubmit,loading,children }) => (
  <div className="grid min-h-screen bg-card font-sans text-content antialiased lg:grid-cols-2">
    <main className="flex flex-col px-6 py-8 sm:px-10">
      {/* The SVG has built-in padding, so negative margins align it with the form */}
      <div className="mx-auto w-full max-w-[380px] lg:mx-0 lg:max-w-none">
        <img src={logo} alt="Lineless" className="-my-[11px] -ml-[11px] w-[171px]" />
      </div>

      <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-10">
        <h1 className="text-page tracking-tight">{title}</h1>
        <p className="mt-1.5 text-body text-content-muted">{subtitle}</p>
        {/* form */}
        <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
          {children}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full !mt-7"
            isLoading={loading}
          >
            {buttonLabel}
          </Button>
        </form>

        <p className="mt-6 text-center text-body text-content-secondary">
          {footerText}{' '}
          <Link
            to={footerTo}
            className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {footerLink}
          </Link>
        </p>
      </div>
    </main>
    <QueuePanel />
  </div>
);


export default AuthLayout


