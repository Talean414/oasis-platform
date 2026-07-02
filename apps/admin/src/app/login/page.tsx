'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { adminLogin } from '../../services/api';

import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [branchId, setBranchId] =
    useState('');

  const [error, setError] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  async function handleLogin(
    e: React.FormEvent,
  ) {
    e.preventDefault();

    setError('');
    setLoading(true);

    // ─────────────────────────────────────
    // BUILD PAYLOAD
    // ─────────────────────────────────────

    const payload = {
      email: email.trim(),

      password,

      branchId:
        branchId.trim(),

      deviceFingerprint: `admin-web-${
        navigator.userAgent
      }`,

      platform: 'web',
    };

    try {
      await adminLogin(
        payload,
      );

      router.push(
        '/dashboard',
      );
    } catch (err: any) {
      console.error('Admin login failed:', err?.message ?? err);

      // ─────────────────────────────────────
      // USER ERROR MESSAGE
      // ─────────────────────────────────────

      const serverMessage =
        err?.response?.data
          ?.message ??
        err?.response?.data
          ?.error ??
        null;

      const networkMessage =
        err?.code ===
          'ERR_NETWORK' ||
        err?.code ===
          'ECONNREFUSED'
          ? `Cannot reach gateway at ${
              process.env
                .NEXT_PUBLIC_GATEWAY_URL ??
              'unknown URL'
            }`
          : null;

      const statusMessage =
        err?.response?.status
          ? `Server responded with status ${err.response.status}`
          : null;

      setError(
        serverMessage ??
          networkMessage ??
          statusMessage ??
          err?.message ??
          'Unknown login error.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.root}>
      <form
        className={styles.card}
        onSubmit={
          handleLogin
        }
      >
        <div
          className={
            styles.brand
          }
        >
          Oasis Admin
        </div>

        <p
          className={
            styles.subtitle
          }
        >
          Sign in to your
          dashboard
        </p>

        {error && (
          <div
            className={
              styles.error
            }
          >
            <strong>
              Login failed
            </strong>

            <p
              style={{
                marginTop: 4,
                fontSize: 12,
                opacity: 0.85,
              }}
            >
              {error}
            </p>
          </div>
        )}

        <input
          className={
            styles.input
          }
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value,
            )
          }
          required
          autoComplete="email"
        />

        <input
          className={
            styles.input
          }
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value,
            )
          }
          required
        />

        <input
          className={
            styles.input
          }
          type="text"
          placeholder="Branch ID"
          value={branchId}
          onChange={(e) =>
            setBranchId(
              e.target.value,
            )
          }
          required
        />

        <button
          className={
            styles.btn
          }
          type="submit"
          disabled={loading}
        >
          {loading
            ? 'Signing in…'
            : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
