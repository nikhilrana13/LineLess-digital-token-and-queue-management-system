import { StatusBadge } from '../../common/StatusBadge';
import { formatDateTime } from '../../../utils/helpers';

const lifecycle = [
  ['Issued', 'createdAt'],
  ['Serving', 'servingAt'],
  ['Completed', 'completedAt'],
  ['Skipped', 'skippedAt'],
  ['Cancelled', 'cancelledAt'],
];

const Row = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4 border-b border-line-subtle py-2 last:border-0">
    <dt className="text-small text-content-muted">{label}</dt>
    <dd className="text-right text-body tabular-nums">{children}</dd>
  </div>
);

export const TokenDetails = ({ token }) => (
  <div className="space-y-5">
    <div className="flex items-center justify-between border-l-4 border-accent pl-4">
      <p className="text-stat tabular-nums">Token {token.tokenNumber}</p>
      <StatusBadge status={token.status} />
    </div>

    <dl>
      <Row label="Customer name">{token.customerName}</Row>
      <Row label="Phone number">{token.customerPhone}</Row>
      <Row label="Source">{token.source}</Row>
    </dl>

    <div>
      <h3 className="mb-1 text-title">Lifecycle</h3>
      <dl>
        {lifecycle.map(([label, key]) => (
          <Row key={key} label={`${label} at`}>{formatDateTime(token[key])}</Row>
        ))}
      </dl>
    </div>
  </div>
);
