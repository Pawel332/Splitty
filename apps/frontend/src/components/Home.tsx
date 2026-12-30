'use client';

import Link from 'next/link';
import { Button, Col, ProgressBar, Row } from 'react-bootstrap';
import { TruncatedText } from '@/components/TruncatedText';
import { MOCK_TRIPS, formatMoney, formatSignedMoney } from '@/lib/mockData';

export function Home() {
  const totalBalance = MOCK_TRIPS.reduce((sum, trip) => sum + trip.myBalance, 0);
  const activeCount = MOCK_TRIPS.filter((trip) => trip.status === 'active').length;
  const settlementCount = MOCK_TRIPS.filter((trip) => trip.status === 'settlement').length;

  const recentExpenses = MOCK_TRIPS.flatMap((trip) =>
    trip.expenses.map((expense) => ({
      ...expense,
      tripId: trip.id,
      tripName: trip.shortName,
    })),
  ).slice(0, 5);

  return (
    <div className="pb-5">
      <div
        className="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4"
        style={{ borderBottom: '1px solid var(--splitty-line)' }}
      >
        <div>
          <h1 className="h2 fw-semibold mb-1" style={{ letterSpacing: '-0.03em' }}>
            Twoje wyjazdy
          </h1>
          <p className="mb-0 small" style={{ color: 'var(--splitty-muted)' }}>
            Szybkie podsumowanie sald, budżetów i ostatnich wydatków.
          </p>
        </div>

        <Button className="splitty-btn-brand px-3 py-2">+ Nowy wyjazd</Button>
      </div>

      <div className="splitty-card mb-4">
        <Row className="g-0">
          <Col
            xs={12}
            md={4}
            className="p-4"
            style={{ borderBottom: '1px solid var(--splitty-line)' }}
          >
            <div className="small mb-1" style={{ color: 'var(--splitty-muted)' }}>
              Łączne saldo
            </div>
            <div
              className="h3 fw-semibold mb-0"
              style={{
                color: totalBalance >= 0 ? 'var(--splitty-brand)' : '#b42318',
                letterSpacing: '-0.03em',
              }}
            >
              {formatSignedMoney(totalBalance)}
            </div>
          </Col>

          <Col
            xs={6}
            md={4}
            className="p-4"
            style={{
              borderBottom: '1px solid var(--splitty-line)',
              borderRight: '1px solid var(--splitty-line)',
            }}
          >
            <div className="small mb-1" style={{ color: 'var(--splitty-muted)' }}>
              Aktywne wyjazdy
            </div>
            <div className="h3 fw-semibold mb-0" style={{ letterSpacing: '-0.03em' }}>
              {activeCount}
            </div>
          </Col>

          <Col
            xs={6}
            md={4}
            className="p-4"
            style={{ borderBottom: '1px solid var(--splitty-line)' }}
          >
            <div className="small mb-1" style={{ color: 'var(--splitty-muted)' }}>
              Do rozliczenia
            </div>
            <div className="h3 fw-semibold mb-0" style={{ letterSpacing: '-0.03em' }}>
              {settlementCount}
            </div>
          </Col>
        </Row>
      </div>

      <Row className="g-3 align-items-stretch">
        <Col xs={12} lg={8} className="d-flex flex-column" style={{ minWidth: 0 }}>
          <div
            className="splitty-card p-4 flex-grow-1 d-flex flex-column"
            style={{ minWidth: 0, overflow: 'hidden' }}
          >
            <div
              className="d-flex justify-content-between align-items-center pb-3 mb-2"
              style={{ borderBottom: '1px solid var(--splitty-line)' }}
            >
              <h2 className="h6 fw-semibold mb-0">Wyjazdy</h2>
              <Link
                href="/trips"
                className="small text-decoration-none fw-medium"
                style={{ color: 'var(--splitty-brand)' }}
              >
                Wszystkie wyjazdy
              </Link>
            </div>

            <div className="d-flex flex-column flex-grow-1">
              {MOCK_TRIPS.slice(0, 2).map((trip, idx) => {
                const progress = Math.min(100, Math.round((trip.spent / trip.budget) * 100));
                const isActive = trip.status === 'active';

                return (
                  <Link
                    key={trip.id}
                    href={`/trips/${trip.id}`}
                    className="text-decoration-none text-dark d-block py-4"
                    style={{
                      minWidth: 0,
                      borderBottom: idx === 0 ? '1px solid var(--splitty-line)' : 'none',
                    }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                      <div style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>
                        <div className="small" style={{ color: 'var(--splitty-muted)' }}>
                          {trip.dates} · {trip.peopleCount} os.
                        </div>
                        <TruncatedText
                          as="h3"
                          text={trip.title}
                          className="h5 fw-semibold mb-0 mt-1"
                          style={{ letterSpacing: '-0.02em' }}
                        />
                      </div>
                      <span
                        className="small fw-medium text-nowrap"
                        style={{
                          flexShrink: 0,
                          color: isActive ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
                        }}
                      >
                        {isActive ? '● Aktywny' : '● Do rozliczenia'}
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

                    <div className="d-flex justify-content-between align-items-center small">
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
        </Col>

        <Col xs={12} lg={4} className="d-flex flex-column" style={{ minWidth: 0 }}>
          <div
            className="splitty-card p-4 flex-grow-1 d-flex flex-column"
            style={{ minWidth: 0, overflow: 'hidden' }}
          >
            <div
              className="d-flex justify-content-between align-items-center pb-3 mb-2"
              style={{ borderBottom: '1px solid var(--splitty-line)' }}
            >
              <h2 className="h6 fw-semibold mb-0">Ostatnie wydatki</h2>
              <Link
                href="/expenses"
                className="small text-decoration-none fw-medium"
                style={{ color: 'var(--splitty-brand)' }}
              >
                Historia
              </Link>
            </div>

            <div className="d-flex flex-column">
              {recentExpenses.map((item, idx) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between align-items-start gap-3 py-3"
                  style={{
                    minWidth: 0,
                    borderBottom:
                      idx === recentExpenses.length - 1 ? 'none' : '1px solid var(--splitty-line)',
                  }}
                >
                  <div className="small" style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>
                    <TruncatedText text={item.title} className="fw-medium" />
                    <TruncatedText
                      text={`${item.tripName} · ${item.payer}`}
                      style={{ color: 'var(--splitty-muted)' }}
                    />
                  </div>
                  <div className="small fw-medium text-nowrap" style={{ flexShrink: 0 }}>
                    {formatMoney(item.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}
