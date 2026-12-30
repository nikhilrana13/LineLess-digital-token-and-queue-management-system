import React from 'react';
import { StatusBadge } from '../../common/StatusBadge';

export const QueueOverview = ({ queue }) => {
  const facts = [
    { label: 'Waiting customers', value: queue.waiting },
    { label: 'Issued tokens', value: queue.issued },
    { label: 'Remaining tokens', value: queue.remaining },
    { label: 'Total token capacity', value: queue.capacity },
  ];

  return (
    <section className="rounded-lg border border-line bg-card" aria-labelledby="queue-heading">
      <div className="flex items-center justify-between border-b border-line-subtle px-5 py-3.5">
        <h3 id="queue-heading" className="text-title">Current queue</h3>
        <StatusBadge status={queue.status} />
      </div>
      <div className="grid gap-6 p-5 md:grid-cols-2">
        <div className="border-l-4 border-accent pl-5">
          <p className="text-small text-content-muted">Currently serving</p>
          <p className="text-[64px] font-semibold leading-[76px] tabular-nums">{queue.currentToken ?? '–'}</p>
        </div>
        <dl>
          {facts.map(({ label, value }) => (
            <div key={label} className="flex justify-between border-b border-line-subtle py-2 last:border-0">
              <dt className="text-small text-content-secondary">{label}</dt>
              <dd className="text-title tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
