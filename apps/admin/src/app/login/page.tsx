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

    // ─────────────────────────────────────
    // FRONTEND DEBUG LOGS
    // ─────────────────────────────────────

    console.group(
      '🔐 OASIS ADMIN LOGIN',
    );

    console.log(
      '📧 Email:',
      payload.email,
    );

    console.log(
      '🏢 Branch ID:',
      payload.branchId,
    );

    console.log(
      '🖥 Platform:',
      payload.platform,
    );

    console.log(
      '🧬 Device Fingerprint:',
      payload.deviceFingerprint,
    );

    console.log(
      '🌐 Gateway URL:',
      process.env
        .NEXT_PUBLIC_GATEWAY_URL,
    );

    console.log(
      '📦 Full Payload:',
      payload,
    );

    console.groupEnd();

    try {
      console.log(
        '🚀 Sending login request...',
      );

      const response =
        await adminLogin(
          payload,
        );

      console.log(
        '✅ LOGIN SUCCESS:',
        response,
      );

      console.log(
        '🔑 Access Token:',
        response.accessToken,
      );

      console.log(
        '♻️ Refresh Token:',
        response.refreshToken,
      );

      console.log(
        '🪪 Session ID:',
        response.sessionId,
      );

      console.log(
        '➡️ Redirecting to dashboard...',
      );

      router.push(
        '/dashboard',
      );
    } catch (err: any) {
      // ─────────────────────────────────────
      // FULL ERROR DEBUGGING
      // ─────────────────────────────────────

      console.group(
        '❌ OASIS LOGIN FAILURE',
      );

      console.error(
        '🧨 Full Error Object:',
        err,
      );

      console.error(
        '📛 Error Name:',
        err?.name,
      );

      console.error(
        '💬 Error Message:',
        err?.message,
      );

      console.error(
        '🏷 Error Code:',
        err?.code,
      );

      console.error(
        '📡 Response Status:',
        err?.response
          ?.status,
      );

      console.error(
        '📦 Response Data:',
        JSON.stringify(
          err?.response
            ?.data,
          null,
          2,
        ),
      );

      console.error(
        '📨 Response Headers:',
        err?.response
          ?.headers,
      );

      console.error(
        '🔗 Request URL:',
        err?.config?.url,
      );

      console.error(
        '🌍 Full URL:',
        `${
          err?.config
            ?.baseURL || ''
        }${
          err?.config?.url ||
          ''
        }`,
      );

      console.error(
        '📤 Request Payload:',
        err?.config?.data,
      );

      console.error(
        '📥 Request Method:',
        err?.config?.method,
      );

      console.error(
        '🧾 Request Headers:',
        err?.config?.headers,
      );

      console.groupEnd();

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

        {/* DEBUG INFO */}
        <div
          style={{
            background:
              '#111827',
            border:
              '1px solid #1f2937',
            borderRadius: 8,
            padding: 10,
            marginBottom: 12,
            fontSize: 11,
            color: '#9ca3af',
          }}
        >
          <div>
            <strong>
              Gateway:
            </strong>{' '}
            {process.env
              .NEXT_PUBLIC_GATEWAY_URL ??
              'NOT SET'}
          </div>

          <div>
            <strong>
              Final Login URL:
            </strong>{' '}
            {`${
              process.env
                .NEXT_PUBLIC_GATEWAY_URL ??
              'MISSING_URL'
            }/auth/login`}
          </div>

          <div>
            <strong>
              Platform:
            </strong>{' '}
            web
          </div>
        </div>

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
