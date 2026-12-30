'use client';

import Link from 'next/link';
import { Button, ProgressBar } from 'react-bootstrap';
import { TruncatedText } from '@/components/TruncatedText';
import { MOCK_TRIPS, formatMoney, formatSignedMoney, getTripStatusMeta } from '@/lib/mockData';

export default function TripsPage() {
  return (
    <div className="pb-5">
      <div
        className="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4"
        style={{ borderBottom: '1px solid var(--splitty-line)' }}
      >
        <div>
          <h1 className="h2 fw-semibold mb-1" style={{ letterSpacing: '-0.03em' }}>
            Wyjazdy
          </h1>
          <p className="mb-0 small" style={{ color: 'var(--splitty-muted)' }}>
            Wszystkie Twoje aktywne i zamknięte wyjazdy ({MOCK_TRIPS.length}).
          </p>
        </div>

        <Button className="splitty-btn-brand px-3 py-2">+ Nowy wyjazd</Button>
      </div>

      <div className="d-flex flex-column gap-3">
        {MOCK_TRIPS.map((trip) => {
          const progress = Math.min(100, Math.round((trip.spent / trip.budget) * 100));
          const statusMeta = getTripStatusMeta(trip.status);

          return (
            <Link
              key={trip.id}
              href={`/trips/${trip.id}`}
              className="splitty-card p-4 text-decoration-none text-dark d-block"
              style={{ minWidth: 0, overflow: 'hidden' }}
            >
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>
                  <div className="small" style={{ color: 'var(--splitty-muted)' }}>
                    {trip.dates} · {trip.peopleCount} os.
                  </div>
                  <TruncatedText
                    as="h2"
                    text={trip.title}
                    className="h5 fw-semibold mb-0 mt-1"
                    style={{ letterSpacing: '-0.02em' }}
                  />
                </div>
                <span className="small fw-medium text-nowrap" style={{ color: statusMeta.color }}>
                  {statusMeta.label}
                </span>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between small mb-2">
                  <span style={{ color: 'var(--splitty-muted)' }}>Wykorzystano budżet</span>
                  <span className="fw-medium">
                    {formatMoney(trip.spent)} / {formatMoney(trip.budget)}
                  </span>
                </div>
                <ProgressBar now={progress} />
              </div>

              <div
                className="d-flex justify-content-between align-items-center pt-3 small"
                style={{ borderTop: '1px solid var(--splitty-line)' }}
              >
                <span style={{ color: 'var(--splitty-muted)' }}>Twoje saldo</span>
                <span
                  className="fw-semibold"
                  style={{ color: trip.myBalance >= 0 ? 'var(--splitty-brand)' : '#b42318' }}
                >
                  {formatSignedMoney(trip.myBalance)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
