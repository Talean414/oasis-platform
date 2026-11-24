'use client';

import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

import { Order } from '../types';

import styles from './OrderQueue.module.css';
import { toast } from '../store/toast.store';
import { useFeaturesStore } from '../store/features.store';
import { fetchReceipt } from '../services/api';
import { printReceipt } from './ReceiptPrint';
import { DiscountApprovals } from './DiscountApprovals';

interface Props {
  orders: Order[];
  total: number;
  loading: boolean;
  filter: string;

  onFilterChange: (
    f: string,
  ) => void;

  onAction: (
    orderId: string,
    status:
      | 'APPROVED'
      | 'REJECTED'
      | 'ON_HOLD',
    reason?: string,
  ) => Promise<void>;

  onRefresh: () => void;
}

const FILTERS = [
  'PENDING',
  'APPROVED',
  'COMPLETED',
  'REJECTED',
  'ON_HOLD',
  'ALL',
];

const STATUS_CONFIG: Record<
  string,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
  }
> = {
  PENDING: {
    label: 'Pending',
    color: '#f59e0b',
    bg: '#451a03',
    border: '#92400e',
  },

  APPROVED: {
    label: 'Approved',
    color: '#22c55e',
    bg: '#14532d',
    border: '#166534',
  },

  COMPLETED: {
    label: 'Complete',
    color: '#22c55e',
    bg: '#14532d',
    border: '#166534',
  },

  REJECTED: {
    label: 'Rejected',
    color: '#e11d48',
    bg: '#4c0519',
    border: '#9f1239',
  },

  ON_HOLD: {
    label: 'On hold',
    color: '#818cf8',
    bg: '#1e1b4b',
    border: '#312e81',
  },

  CANCELLED: {
    label: 'Cancelled',
    color: '#71717a',
    bg: '#18181b',
    border: '#27272a',
  },
};

export function OrderQueue({
  orders,
  total,
  loading,
  filter,
  onFilterChange,
  onAction,
  onRefresh,
}: Props) {
  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const [actionLoading, setActionLoading] =
    useState<string | null>(null);

  const [rejectReason, setRejectReason] =
    useState('');

  const showReceipts = useFeaturesStore((st) => st.isOn('pos.receipts'));
  const [printing, setPrinting] = useState<string | null>(null);
  const [showRejectInput, setShowRejectInput] =
    useState<string | null>(null);

  async function doAction(
    orderId: string,
    status:
      | 'APPROVED'
      | 'REJECTED'
      | 'ON_HOLD',
    reason?: string,
  ) {
    setActionLoading(orderId);

    try {
      await onAction(
        orderId,
        status,
        reason,
      );

      if (
        showRejectInput ===
        orderId
      ) {
        setShowRejectInput(null);

        setRejectReason('');
      }
    } finally {
      setActionLoading(null);
    }
  }

  return (
    <div className={styles.root}>
      {/* HEADER */}

      <DiscountApprovals />

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            Order queue
          </h1>

          <p
            className={
              styles.subtitle
            }
          >
            {total} order
            {total !== 1
              ? 's'
              : ''}{' '}
            total
          </p>
        </div>

        <button
          className={
            styles.refreshBtn
          }
          onClick={onRefresh}
        >
          ↻ Refresh
        </button>
      </div>

      {/* FILTERS */}

      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`${
              styles.filterBtn
            } ${
              filter === f
                ? styles.filterBtnActive
                : ''
            }`}
            onClick={() =>
              onFilterChange(f)
            }
          >
            {f === 'ON_HOLD'
              ? 'On hold'
              : f.charAt(0) +
                f
                  .slice(1)
                  .toLowerCase()}
          </button>
        ))}
      </div>

      {/* CONTENT */}

      {loading ? (
        <div className={styles.empty}>
          Loading orders…
        </div>
      ) : orders.length === 0 ? (
        <div className={styles.empty}>
          No orders found.
        </div>
      ) : (
        <div className={styles.list}>
          {orders.map((order) => {
            // ─────────────────────────────
            // SAFE FALLBACKS
            // Prisma Decimal fields serialize as strings over JSON.
            // Always coerce to Number before display or arithmetic.
            // ─────────────────────────────

            const safeItems =
              Array.isArray(order.items)
                ? order.items
                : [];

            // FIX: Prisma returns Decimal as string e.g. "250.00" — Number() handles both
            const safeTotal = Number(order.total ?? 0);

            const safeEmployeeId =
              order.employeeId ?? 'unknown';

            if (!Array.isArray(order.items)) {
              console.error('⚠️ ORDER MISSING ITEMS:', order);
            }

            const cfg =
              STATUS_CONFIG[order.status] ??
              STATUS_CONFIG.PENDING;

            const isExpanded = expandedId === order.id;
            const isPending = order.status === 'PENDING';
            const isActing = actionLoading === order.id;
            // Approval consumes stock, so it needs the order paid in full. The
            // server enforces this too; the UI just explains it up front.
            const balanceDue = Number(order.balanceDue ?? 0);
            const amountPaid = Number(order.amountPaid ?? 0);
            const awaitingPayment = balanceDue > 0;
            const cashTaken = amountPaid > 0;
            const showReject = showRejectInput === order.id;

            return (
              <div
                key={order.id}
                className={`${styles.card} ${
                  isPending ? styles.cardPending : ''
                }`}
              >
                {/* HEADER */}

                <div
                  className={styles.cardHeader}
                  onClick={() =>
                    setExpandedId(
                      isExpanded ? null : order.id,
                    )
                  }
                >
                  <div className={styles.cardLeft}>
                    <span
                      className={styles.statusBadge}
                      style={{
                        color: cfg.color,
                        background: cfg.bg,
                        borderColor: cfg.border,
                      }}
                    >
                      {cfg.label}
                    </span>

                    <div className={styles.cardMeta}>
                      <span className={styles.cardEmployee}>
                        {safeEmployeeId.slice(0, 8)}…
                      </span>

                      <span className={styles.cardDot}>·</span>

                      <span className={styles.cardType}>
                        {order.orderType}
                      </span>

                      <span className={styles.cardDot}>·</span>

                      <span className={styles.cardItems}>
                        {safeItems.length} item
                        {safeItems.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    {order.notes && (
                      <span className={styles.notesBadge}>
                        📝 Note
                      </span>
                    )}
                  </div>

                  <div className={styles.cardRight}>
                    <span className={styles.cardTotal}>
                      KES {safeTotal.toLocaleString()}
                    </span>

                    <span className={styles.cardTime}>
                      {formatDistanceToNow(
                        new Date(order.createdAt),
                        { addSuffix: true },
                      )}
                    </span>

                    <span className={styles.chevron}>
                      {isExpanded ? '▲' : '▼'}
                    </span>
                  </div>
                </div>

                {/* BODY */}

                {isExpanded && (
                  <div className={styles.cardBody}>
                    {safeItems.length === 0 ? (
                      <div className={styles.empty}>
                        No items attached to this order.
                      </div>
                    ) : (
                      <table className={styles.itemsTable}>
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th>SKU</th>
                            <th className={styles.right}>Qty</th>
                            <th className={styles.right}>Unit price</th>
                            <th className={styles.right}>Total</th>
                          </tr>
                        </thead>

                        <tbody>
                          {safeItems.map((item: any) => (
                            <tr key={item.id}>
                              <td>{item.productName}</td>

                              <td className={styles.sku}>
                                {item.productSku}
                              </td>

                              <td className={styles.right}>
                                {item.quantity}
                              </td>

                              {/* FIX: coerce Decimal strings to Number */}
                              <td className={styles.right}>
                                KES{' '}
                                {Number(
                                  item.selectedPrice ?? 0,
                                ).toLocaleString()}
                              </td>

                              <td className={styles.right}>
                                KES{' '}
                                {Number(
                                  item.total ?? 0,
                                ).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* TOTAL */}

                    <div className={styles.totalRow}>
                      <span>Order total</span>

                      <span className={styles.totalValue}>
                        KES {safeTotal.toLocaleString()}
                      </span>
                    </div>

                    {/* NOTES */}

                    {order.notes && (
                      <div className={styles.notesBox}>
                        <span className={styles.notesLabel}>
                          Note from employee
                        </span>

                        <p className={styles.notesText}>
                          {order.notes}
                        </p>
                      </div>
                    )}

                    {/* REJECT INPUT */}

                    {showReject && (
                      <div className={styles.rejectSection}>
                        <input
                          className={styles.rejectInput}
                          placeholder="Reason for voiding this sale (required)"
                          value={rejectReason}
                          onChange={(e) =>
                            setRejectReason(e.target.value)
                          }
                          autoFocus
                        />
                      </div>
                    )}

                    {/* ACTIONS */}

                    {isPending && (
                      <div className={styles.paymentLine}>
                        <span>Paid KES {Number(order.amountPaid ?? 0).toLocaleString('en-KE', { minimumFractionDigits: 2 })}</span>
                        {showReceipts && order.vatAmount !== undefined && (
                          <span>Incl. VAT KES {Number(order.vatAmount).toLocaleString('en-KE', { minimumFractionDigits: 2 })}</span>
                        )}
                        <span className={awaitingPayment ? styles.balanceOpen : styles.balanceClear}>
                          {awaitingPayment
                            ? `Balance due KES ${balanceDue.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`
                            : 'Paid in full'}
                        </span>
                      </div>
                    )}

                    {showReceipts &&
                      // Zero-value replacement orders get no receipt (owner decision, D11).
                      !(Number(order.total) === 0 && !!order.exchangeOfOrderId) &&
                      (order.status === 'APPROVED' || order.status === 'COMPLETED') && (
                      <div className={styles.actions}>
                        <button
                          className={styles.holdBtn}
                          disabled={printing === order.id}
                          onClick={async () => {
                            setPrinting(order.id);
                            try {
                              const receipt = await fetchReceipt(order.id);
                              if (!(await printReceipt(receipt))) {
                                toast.error('Allow pop-ups for this site to print the receipt.');
                              }
                            } catch (err: any) {
                              toast.error(err?.response?.data?.message ?? 'Could not load the receipt.');
                            } finally {
                              setPrinting(null);
                            }
                          }}
                        >
                          {printing === order.id ? 'Preparing…' : '🖨 Print receipt'}
                        </button>
                      </div>
                    )}

                    {isPending && awaitingPayment && (
                      <p className={styles.hint}>
                        Completes automatically when the cash tender clears the balance.
                      </p>
                    )}

                    {isPending && (
                      <div className={styles.actions}>
                        <button
                          className={styles.holdBtn}
                          onClick={() =>
                            doAction(order.id, 'ON_HOLD')
                          }
                          disabled={isActing}
                        >
                          ⏸ Hold
                        </button>

                        {showReject ? (
                          <>
                            <button
                              className={styles.rejectConfirmBtn}
                              disabled={isActing || !rejectReason.trim()}
                              onClick={() =>
                                doAction(
                                  order.id,
                                  'REJECTED',
                                  rejectReason,
                                )
                              }
                            >
                              Confirm void
                            </button>

                            <button
                              className={styles.cancelRejectBtn}
                              onClick={() => {
                                setShowRejectInput(null);
                                setRejectReason('');
                              }}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            className={styles.rejectBtn}
                            onClick={() =>
                              setShowRejectInput(order.id)
                            }
                            disabled={isActing || cashTaken}
                            title={cashTaken ? 'Cash has been taken on this order. Refunds are not available yet.' : undefined}
                          >
                            ✗ Void sale
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
