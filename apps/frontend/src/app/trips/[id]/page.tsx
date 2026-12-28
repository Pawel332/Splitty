'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Button, Col, Dropdown, Form, Modal, ProgressBar, Row } from 'react-bootstrap';
import { TruncatedText } from '@/components/TruncatedText';
import {
  MOCK_FRIENDS,
  MOCK_TRIPS,
  formatMoney,
  formatSignedMoney,
  getBalanceSummary,
  getInitials,
  type FriendSuggestion,
  type TripParticipant,
  type TripStatus,
} from '@/lib/mockData';

const MAX_VISIBLE_AVATARS = 4;

const STATUS_META: Record<TripStatus, { label: string; color: string }> = {
  active: { label: '● Aktywny', color: 'var(--splitty-brand)' },
  settlement: { label: '● Do rozliczenia', color: '#b54708' },
  settled: { label: '● Rozliczony', color: 'var(--splitty-muted)' },
};

type PageTab = 'overview' | 'participants';
type AddParticipantTab = 'friends' | 'invite';

export default function TripDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const trip = MOCK_TRIPS.find((t) => t.id === params.id);

  const [activeTab, setActiveTab] = useState<PageTab>('overview');

  const [title, setTitle] = useState(trip?.title ?? '');
  const [dates, setDates] = useState(trip?.dates ?? '');
  const [budget, setBudget] = useState(trip?.budget ?? 0);
  const [status, setStatus] = useState<TripStatus>(trip?.status ?? 'active');
  const [participants, setParticipants] = useState<TripParticipant[]>(trip?.participants ?? []);

  const [addTab, setAddTab] = useState<AddParticipantTab>('friends');
  const [friendQuery, setFriendQuery] = useState('');
  const [inviteQuery, setInviteQuery] = useState('');
  const [inviteMessage, setInviteMessage] = useState<string | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDates, setEditDates] = useState(dates);
  const [editBudget, setEditBudget] = useState(String(budget));

  const [visibleCodeId, setVisibleCodeId] = useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  if (!trip) {
    return (
      <div className="py-5">
        <h1 className="h4 fw-semibold mb-2">Nie znaleziono wyjazdu</h1>
        <p className="small mb-3" style={{ color: 'var(--splitty-muted)' }}>
          Ten wyjazd nie istnieje albo został usunięty.
        </p>
        <Link
          href="/trips"
          className="small fw-medium text-decoration-none"
          style={{ color: 'var(--splitty-brand)' }}
        >
          ← Wróć do listy wyjazdów
        </Link>
      </div>
    );
  }

  const safeBudget = budget > 0 ? budget : 1;
  const progress = Math.min(100, Math.round((trip.spent / safeBudget) * 100));
  const statusMeta = STATUS_META[status];
  const visibleParticipants = participants.slice(0, MAX_VISIBLE_AVATARS);
  const extraCount = Math.max(0, participants.length - MAX_VISIBLE_AVATARS);

  const participantEmails = new Set(
    participants.map((p) => p.email?.toLowerCase()).filter(Boolean),
  );

  const availableFriends = MOCK_FRIENDS.filter((friend) => {
    if (participantEmails.has(friend.email.toLowerCase())) return false;
    const q = friendQuery.trim().toLowerCase();
    if (!q) return true;
    return friend.name.toLowerCase().includes(q) || friend.email.toLowerCase().includes(q);
  });

  const inviteMatches = MOCK_FRIENDS.filter((user) => {
    if (participantEmails.has(user.email.toLowerCase())) return false;
    const q = inviteQuery.trim().toLowerCase();
    if (!q) return false;
    return user.name.toLowerCase().includes(q) || user.email.toLowerCase().includes(q);
  });

  const openParticipantsAdd = () => {
    setAddTab('friends');
    setActiveTab('participants');
  };

  const openEditModal = () => {
    setEditTitle(title);
    setEditDates(dates);
    setEditBudget(String(budget));
    setShowEditModal(true);
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = editTitle.trim();
    const parsedBudget = Number(editBudget.replace(',', '.'));
    if (!trimmedTitle) return;

    setTitle(trimmedTitle);
    if (editDates.trim()) setDates(editDates.trim());
    if (!Number.isNaN(parsedBudget) && parsedBudget > 0) setBudget(parsedBudget);
    setShowEditModal(false);
  };

  const handleDeleteTrip = () => {
    if (window.confirm(`Na pewno chcesz usunąć wyjazd „${title}”?`)) {
      router.push('/trips');
    }
  };

  const handleAddFriend = (friend: FriendSuggestion) => {
    if (participantEmails.has(friend.email.toLowerCase())) return;
    setParticipants((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}-${friend.id}`,
        name: friend.name,
        email: friend.email,
        avatarUrl: friend.avatarUrl,
        role: 'member',
      },
    ]);
    setInviteMessage(`Dodano ${friend.name} do wyjazdu.`);
    window.setTimeout(() => setInviteMessage(null), 2500);
  };

  const handleRemoveParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCopy = async (id: string, value: string) => {
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, value.length);

      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copied) {
      setCopiedCodeId(id);
      window.setTimeout(() => {
        setCopiedCodeId((prev) => (prev === id ? null : prev));
      }, 1500);
    } else {
      setCopiedCodeId(null);
    }
  };

  const handleToggleVisibility = (id: string, currentlyVisible: boolean) => {
    if (currentlyVisible) {
      setVisibleCodeId(null);
      setCopiedCodeId((prev) => (prev === id ? null : prev));
      return;
    }
    setVisibleCodeId(id);
  };

  return (
    <div className="pb-5">
      <div className="mb-3">
        <Link
          href="/trips"
          className="small text-decoration-none"
          style={{ color: 'var(--splitty-muted)' }}
        >
          ← Wszystkie wyjazdy
        </Link>
      </div>

      <div className="splitty-card px-4 py-3 mb-3">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none d-inline-flex align-items-center"
              onClick={() => setActiveTab('participants')}
              aria-label={`Przejdź do zakładki uczestników (${participants.length})`}
            >
              <div className="d-flex align-items-center">
                {visibleParticipants.map((person, idx) => (
                  <div
                    key={person.id}
                    title={person.name}
                    className="rounded-circle d-flex align-items-center justify-content-center fw-semibold"
                    style={{
                      width: 34,
                      height: 34,
                      marginLeft: idx === 0 ? 0 : -10,
                      backgroundColor: person.avatarUrl ? 'transparent' : '#eef3f0',
                      color: 'var(--splitty-brand)',
                      border: '2px solid #ffffff',
                      boxShadow: '0 0 0 1px var(--splitty-line)',
                      fontSize: '0.72rem',
                      overflow: 'hidden',
                      zIndex: visibleParticipants.length - idx,
                    }}
                  >
                    {person.avatarUrl ? (
                      <img
                        src={person.avatarUrl}
                        alt={person.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      getInitials(person.name)
                    )}
                  </div>
                ))}

                {extraCount > 0 && (
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-semibold"
                    title={`Jeszcze ${extraCount} os.`}
                    style={{
                      width: 34,
                      height: 34,
                      marginLeft: -10,
                      backgroundColor: '#f5f7f6',
                      color: 'var(--splitty-muted)',
                      border: '2px solid #ffffff',
                      boxShadow: '0 0 0 1px var(--splitty-line)',
                      fontSize: '0.72rem',
                      zIndex: 0,
                    }}
                  >
                    +{extraCount}
                  </div>
                )}
              </div>
            </button>

            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none small fw-medium"
              style={{ color: 'var(--splitty-brand)' }}
              onClick={openParticipantsAdd}
            >
              + Dodaj
            </button>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Dropdown align="end">
              <Dropdown.Toggle
                id="trip-options-dropdown"
                size="sm"
                className="px-3 py-1 fw-medium"
                style={{
                  backgroundColor: '#f5f7f6',
                  borderColor: 'var(--splitty-line)',
                  color: '#111a16',
                }}
              >
                Opcje
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow-sm" style={{ borderColor: 'var(--splitty-line)' }}>
                <Dropdown.Item onClick={openEditModal} className="small">
                  Edytuj wyjazd
                </Dropdown.Item>
                <Dropdown.Item onClick={() => setActiveTab('participants')} className="small">
                  Zarządzaj uczestnikami
                </Dropdown.Item>

                {status === 'settlement' && (
                  <Dropdown.Item onClick={() => setStatus('active')} className="small">
                    Wznów wyjazd
                  </Dropdown.Item>
                )}

                {status === 'settled' && (
                  <Dropdown.Item onClick={() => setStatus('settlement')} className="small">
                    Cofnij do rozliczenia
                  </Dropdown.Item>
                )}

                <Dropdown.Divider />
                <Dropdown.Item
                  onClick={handleDeleteTrip}
                  className="small"
                  style={{ color: '#b42318' }}
                >
                  Usuń wyjazd
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            {status === 'active' && (
              <Button
                type="button"
                size="sm"
                className="px-3 py-1 fw-medium"
                style={{
                  backgroundColor: '#fef3f2',
                  borderColor: '#fecdca',
                  color: '#b42318',
                }}
                onClick={() => setStatus('settlement')}
              >
                Zakończ wyjazd
              </Button>
            )}

            {status === 'settlement' && (
              <Button
                type="button"
                size="sm"
                className="splitty-btn-brand px-3 py-1 fw-medium"
                onClick={() => setStatus('settled')}
              >
                Oznacz jako rozliczony
              </Button>
            )}

            {status === 'settled' && (
              <span className="small fw-medium px-2 py-1" style={{ color: 'var(--splitty-muted)' }}>
                Wyjazd rozliczony
              </span>
            )}
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Sekcje wyjazdu"
        className="d-flex gap-2 mb-3"
        style={{ borderBottom: '1px solid var(--splitty-line)' }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          className="btn btn-link px-3 py-2 text-decoration-none small fw-medium"
          style={{
            color: activeTab === 'overview' ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
            borderBottom:
              activeTab === 'overview' ? '2px solid var(--splitty-brand)' : '2px solid transparent',
            borderRadius: 0,
            marginBottom: -1,
          }}
          onClick={() => setActiveTab('overview')}
        >
          Przegląd
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'participants'}
          className="btn btn-link px-3 py-2 text-decoration-none small fw-medium"
          style={{
            color: activeTab === 'participants' ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
            borderBottom:
              activeTab === 'participants'
                ? '2px solid var(--splitty-brand)'
                : '2px solid transparent',
            borderRadius: 0,
            marginBottom: -1,
          }}
          onClick={() => setActiveTab('participants')}
        >
          Uczestnicy ({participants.length})
        </button>
      </div>

      {activeTab === 'overview' ? (
        <Row className="g-3 align-items-start">
          <Col xs={12} lg={8} style={{ minWidth: 0 }}>
            <div className="splitty-card p-4" style={{ minWidth: 0, overflow: 'hidden' }}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
                <div style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>
                  <div className="small" style={{ color: 'var(--splitty-muted)' }}>
                    {dates} · {participants.length} os.
                  </div>
                  <TruncatedText
                    as="h1"
                    text={title}
                    className="h4 fw-semibold mb-0 mt-1"
                    style={{ letterSpacing: '-0.02em' }}
                  />
                </div>
                <span className="small fw-medium text-nowrap" style={{ color: statusMeta.color }}>
                  {statusMeta.label}
                </span>
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between small mb-2">
                  <span style={{ color: 'var(--splitty-muted)' }}>Wykorzystano budżet</span>
                  <span className="fw-medium">
                    {formatMoney(trip.spent)} / {formatMoney(budget)}
                  </span>
                </div>
                <ProgressBar now={progress} />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <span
                  className="small fw-medium text-uppercase"
                  style={{
                    color: 'var(--splitty-muted)',
                    letterSpacing: '0.05em',
                    fontSize: '0.72rem',
                  }}
                >
                  Ostatnie wydatki
                </span>
                <Link
                  href="/expenses"
                  className="small text-decoration-none fw-medium"
                  style={{ color: 'var(--splitty-brand)' }}
                >
                  Zobacz wszystkie
                </Link>
              </div>

              <div className="d-flex flex-column">
                {trip.expenses.map((item, idx) => (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between align-items-center gap-3 py-3"
                    style={{
                      minWidth: 0,
                      borderTop: idx === 0 ? '1px solid var(--splitty-line)' : 'none',
                      borderBottom:
                        idx === trip.expenses.length - 1 ? 'none' : '1px solid var(--splitty-line)',
                    }}
                  >
                    <div style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>
                      <TruncatedText text={item.title} className="fw-medium" />
                      <TruncatedText
                        text={`${item.payer} · ${item.split}`}
                        className="small"
                        style={{ color: 'var(--splitty-muted)' }}
                      />
                    </div>
                    <div className="fw-medium text-nowrap" style={{ flexShrink: 0 }}>
                      {formatMoney(item.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>

          <Col xs={12} lg={4} style={{ minWidth: 0 }}>
            <div className="splitty-card d-flex flex-column">
              <div className="p-4" style={{ borderBottom: '1px solid var(--splitty-line)' }}>
                <div className="small mb-2" style={{ color: 'var(--splitty-muted)' }}>
                  Twoje saldo w tym wyjeździe
                </div>
                <div
                  className="h2 fw-semibold mb-1"
                  style={{
                    color: trip.myBalance >= 0 ? 'var(--splitty-brand)' : '#b42318',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {formatSignedMoney(trip.myBalance)}
                </div>
                <p className="small mb-0" style={{ color: 'var(--splitty-muted)' }}>
                  {status === 'settled'
                    ? 'Wszystkie rozliczenia w tym wyjeździe zostały zamknięte.'
                    : getBalanceSummary(trip.myBalance)}
                </p>
              </div>

              <div className="p-4 d-flex flex-column">
                <h2 className="h6 fw-semibold mb-2">Kody i dostępy</h2>
                <p className="small mb-3" style={{ color: 'var(--splitty-muted)' }}>
                  PIN-y i hasła odszyfrowujesz dopiero na żądanie.
                </p>

                <div className="d-flex flex-column">
                  {trip.codes.map((code, idx) => {
                    const isVisible = !code.masked || visibleCodeId === code.id;
                    const isCopied = copiedCodeId === code.id;

                    return (
                      <div
                        key={code.id}
                        className="d-flex justify-content-between align-items-center gap-2 py-2"
                        style={{
                          borderTop: idx === 0 ? '1px solid var(--splitty-line)' : 'none',
                          borderBottom:
                            idx === trip.codes.length - 1
                              ? 'none'
                              : '1px solid var(--splitty-line)',
                        }}
                      >
                        <div className="small">
                          <div style={{ color: 'var(--splitty-muted)' }}>{code.label}</div>
                          <div
                            className="fw-medium"
                            style={{
                              fontFamily:
                                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                              letterSpacing: isVisible ? '0.04em' : '0.12em',
                            }}
                          >
                            {isVisible ? code.value : '•'.repeat(code.value.length)}
                          </div>
                        </div>

                        <div className="d-flex align-items-center gap-3 flex-shrink-0">
                          {isVisible && (
                            <button
                              type="button"
                              className="btn btn-link btn-sm p-0 text-decoration-none fw-medium"
                              style={{
                                color: isCopied ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
                              }}
                              onClick={() => handleCopy(code.id, code.value)}
                            >
                              {isCopied ? 'Skopiowano' : 'Kopiuj'}
                            </button>
                          )}
                          {code.masked && (
                            <button
                              type="button"
                              className="btn btn-link btn-sm p-0 text-decoration-none fw-medium"
                              style={{ color: 'var(--splitty-brand)' }}
                              onClick={() => handleToggleVisibility(code.id, isVisible)}
                            >
                              {isVisible ? 'Ukryj' : 'Pokaż'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      ) : (
        <Row className="g-3 align-items-start">
          <Col xs={12} lg={7} style={{ minWidth: 0 }}>
            <div className="splitty-card p-4">
              <h2 className="h6 fw-semibold mb-3">Obecni uczestnicy ({participants.length})</h2>
              <div className="d-flex flex-column">
                {participants.map((person, idx) => (
                  <div
                    key={person.id}
                    className="d-flex align-items-center justify-content-between gap-3 py-3"
                    style={{
                      borderTop: idx === 0 ? '1px solid var(--splitty-line)' : 'none',
                      borderBottom:
                        idx === participants.length - 1 ? 'none' : '1px solid var(--splitty-line)',
                    }}
                  >
                    <div className="d-flex align-items-center gap-3" style={{ minWidth: 0 }}>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center fw-semibold flex-shrink-0"
                        style={{
                          width: 36,
                          height: 36,
                          backgroundColor: '#eef3f0',
                          color: 'var(--splitty-brand)',
                          fontSize: '0.75rem',
                          overflow: 'hidden',
                        }}
                      >
                        {person.avatarUrl ? (
                          <img
                            src={person.avatarUrl}
                            alt={person.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          getInitials(person.name)
                        )}
                      </div>
                      <div className="small" style={{ minWidth: 0 }}>
                        <TruncatedText text={person.name} className="fw-medium" />
                        <div style={{ color: 'var(--splitty-muted)' }}>
                          {person.role === 'owner' ? 'Organizator' : 'Uczestnik'}
                          {person.email ? ` · ${person.email}` : ''}
                        </div>
                      </div>
                    </div>

                    {person.role !== 'owner' && (
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-decoration-none fw-medium flex-shrink-0"
                        style={{ color: '#b42318' }}
                        onClick={() => handleRemoveParticipant(person.id)}
                      >
                        Usuń
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Col>

          <Col xs={12} lg={5} style={{ minWidth: 0 }}>
            <div className="splitty-card p-4">
              <div
                className="d-flex gap-4 mb-3"
                style={{ borderBottom: '1px solid var(--splitty-line)' }}
              >
                <button
                  type="button"
                  className="btn btn-link p-0 pb-2 text-decoration-none small fw-medium"
                  style={{
                    color: addTab === 'friends' ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
                    borderBottom:
                      addTab === 'friends'
                        ? '2px solid var(--splitty-brand)'
                        : '2px solid transparent',
                    borderRadius: 0,
                  }}
                  onClick={() => setAddTab('friends')}
                >
                  Z listy znajomych
                </button>
                <button
                  type="button"
                  className="btn btn-link p-0 pb-2 text-decoration-none small fw-medium"
                  style={{
                    color: addTab === 'invite' ? 'var(--splitty-brand)' : 'var(--splitty-muted)',
                    borderBottom:
                      addTab === 'invite'
                        ? '2px solid var(--splitty-brand)'
                        : '2px solid transparent',
                    borderRadius: 0,
                  }}
                  onClick={() => setAddTab('invite')}
                >
                  Zaproś
                </button>
              </div>

              {inviteMessage && (
                <div className="small mb-3 fw-medium" style={{ color: 'var(--splitty-brand)' }}>
                  {inviteMessage}
                </div>
              )}

              {addTab === 'friends' ? (
                <div>
                  <Form.Control
                    size="sm"
                    type="search"
                    placeholder="Szukaj wśród znajomych..."
                    value={friendQuery}
                    onChange={(e) => setFriendQuery(e.target.value)}
                    className="mb-3"
                  />

                  {availableFriends.length === 0 ? (
                    <div className="small py-2" style={{ color: 'var(--splitty-muted)' }}>
                      Brak znajomych do dodania.
                    </div>
                  ) : (
                    <div className="d-flex flex-column">
                      {availableFriends.map((friend, idx) => (
                        <div
                          key={friend.id}
                          className="d-flex align-items-center justify-content-between gap-3 py-2"
                          style={{
                            borderBottom:
                              idx === availableFriends.length - 1
                                ? 'none'
                                : '1px solid var(--splitty-line)',
                          }}
                        >
                          <div className="d-flex align-items-center gap-2" style={{ minWidth: 0 }}>
                            <div
                              className="rounded-circle d-flex align-items-center justify-content-center fw-semibold flex-shrink-0"
                              style={{
                                width: 30,
                                height: 30,
                                backgroundColor: '#eef3f0',
                                color: 'var(--splitty-brand)',
                                fontSize: '0.7rem',
                              }}
                            >
                              {getInitials(friend.name)}
                            </div>
                            <div className="small" style={{ minWidth: 0 }}>
                              <TruncatedText text={friend.name} className="fw-medium" />
                              <TruncatedText
                                text={friend.email}
                                style={{ color: 'var(--splitty-muted)' }}
                              />
                            </div>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            className="splitty-btn-brand px-2 py-1 flex-shrink-0"
                            onClick={() => handleAddFriend(friend)}
                          >
                            Dodaj
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="small mb-2" style={{ color: 'var(--splitty-muted)' }}>
                    Wyszukaj użytkownika po nazwie, aby dodać go do wyjazdu.
                  </div>
                  <Form.Control
                    size="sm"
                    type="search"
                    placeholder="Szukaj użytkownika..."
                    value={inviteQuery}
                    onChange={(e) => setInviteQuery(e.target.value)}
                  />

                  {inviteQuery.trim().length > 0 && inviteMatches.length === 0 && (
                    <div className="small py-3" style={{ color: 'var(--splitty-muted)' }}>
                      Nie znaleziono pasujących użytkowników.
                    </div>
                  )}

                  {inviteMatches.length > 0 && (
                    <div className="d-flex flex-column mt-3">
                      {inviteMatches.map((user, idx) => (
                        <div
                          key={user.id}
                          className="d-flex align-items-center justify-content-between gap-3 py-2"
                          style={{
                            borderBottom:
                              idx === inviteMatches.length - 1
                                ? 'none'
                                : '1px solid var(--splitty-line)',
                          }}
                        >
                          <div className="small" style={{ minWidth: 0 }}>
                            <TruncatedText text={user.name} className="fw-medium" />
                            <TruncatedText
                              text={user.email}
                              style={{ color: 'var(--splitty-muted)' }}
                            />
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            className="splitty-btn-brand px-2 py-1 flex-shrink-0"
                            onClick={() => handleAddFriend(user)}
                          >
                            Dodaj
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Col>
        </Row>
      )}

      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton style={{ borderBottom: '1px solid var(--splitty-line)' }}>
          <Modal.Title className="h6 fw-semibold mb-0">Edytuj wyjazd</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSaveEdit}>
          <Modal.Body className="p-4 d-flex flex-column gap-3">
            <Form.Group>
              <Form.Label className="small fw-medium mb-1">Nazwa wyjazdu</Form.Label>
              <Form.Control
                size="sm"
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group>
              <Form.Label className="small fw-medium mb-1">Termin</Form.Label>
              <Form.Control
                size="sm"
                type="text"
                value={editDates}
                onChange={(e) => setEditDates(e.target.value)}
                placeholder="np. 12–15 czerwca 2026"
              />
            </Form.Group>

            <Form.Group>
              <Form.Label className="small fw-medium mb-1">Budżet (zł)</Form.Label>
              <Form.Control
                size="sm"
                type="number"
                min="1"
                step="0.01"
                value={editBudget}
                onChange={(e) => setEditBudget(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer style={{ borderTop: '1px solid var(--splitty-line)' }}>
            <Button
              type="button"
              size="sm"
              variant="link"
              className="text-decoration-none"
              style={{ color: 'var(--splitty-muted)' }}
              onClick={() => setShowEditModal(false)}
            >
              Anuluj
            </Button>
            <Button type="submit" size="sm" className="splitty-btn-brand px-3">
              Zapisz zmiany
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}
