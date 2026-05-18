import {
  Inject,
  forwardRef,
} from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { Server, Socket } from 'socket.io';
import type { KioskExitAttemptPayload } from '../modules/realtime/kiosk.types';
import { RealtimeService } from '../modules/realtime/realtime.service';

@WebSocketGateway({
  cors: {
    // Locked to configured origins — was '*' which allowed any website
    // to connect and receive live order/employee/inventory data
    origin: (origin: string, callback: Function) => {
      // Allow connections with no origin (e.g. server-to-server, curl)
      // only in non-production environments
      if (!origin && process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }
      const allowed = (process.env.CORS_ORIGIN ?? '')
        .split(',')
        .map((o) => o.trim());
      if (allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`WebSocket origin not allowed: ${origin}`));
      }
    },
    credentials: true,
  },
})
export class RealtimeGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(
    @Inject(forwardRef(() => RealtimeService))
    private readonly realtimeService: RealtimeService,
    @InjectPinoLogger(RealtimeGateway.name)
    private readonly logger: PinoLogger,
  ) {}

  // ── Connection Events ─────────────────────────────────────────────────────

  handleConnection(client: Socket) {
    // NOTE: Full JWT verification on WebSocket handshake requires passing
    // the token in socket.io handshake auth: { token: 'Bearer ...' }
    // and verifying it here with your JWT public key.
    // For now we log the connection — authentication can be layered in
    // once the JWT public key is available to this service via env.
    this.logger.info(
      { event: 'ws.client.connected', clientId: client.id },
      'WebSocket client connected',
    );
  }

  handleDisconnect(client: Socket) {
    const { employeeId, branchId } = client.data ?? {};

    this.logger.info(
      { event: 'ws.client.disconnected', clientId: client.id, employeeId, branchId },
      'WebSocket client disconnected',
    );

    if (employeeId && branchId) {
      this.realtimeService.unregisterEmployee(branchId, employeeId);
      this.server.to(`branch:${branchId}`).emit('employee.disconnected', { employeeId });
    }
  }

  // ── Branch Room Join ──────────────────────────────────────────────────────

  @SubscribeMessage('join_branch')
  async handleJoinBranch(
    @ConnectedSocket() client: Socket,
    @MessageBody() branchId: string,
  ) {
    if (!branchId || typeof branchId !== 'string' || branchId.length > 100) {
      return { error: 'Invalid branchId' };
    }

    await client.join(`branch:${branchId}`);

    this.logger.debug(
      { event: 'ws.branch.joined', clientId: client.id, branchId },
      'Client joined branch room',
    );

    const existing = this.realtimeService.getConnectedEmployees(branchId);

    if (existing.length > 0) {
      client.emit('employees.snapshot', existing);
    }

    return { joined: branchId };
  }

  // ── Employee Room Join ────────────────────────────────────────────────────

  @SubscribeMessage('join_employee')
  async handleJoinEmployee(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: any,
  ) {
    // Basic shape + length validation — WebSocket messages bypass class-validator
    if (
      !payload?.employeeId ||
      !payload?.branchId ||
      typeof payload.employeeId !== 'string' ||
      typeof payload.branchId !== 'string' ||
      payload.employeeId.length > 100 ||
      payload.branchId.length > 100
    ) {
      this.logger.warn(
        { event: 'ws.join_employee.invalid_payload', payload },
        'Invalid join_employee payload',
      );
      return { error: 'Invalid payload' };
    }

    await client.join(`employee:${payload.employeeId}`);

    // Store metadata on socket for use in disconnect handler
    client.data.employeeId = payload.employeeId;
    client.data.branchId = payload.branchId;
    client.data.employeeName = payload.employeeName;
    client.data.kioskMode = payload.kioskMode ?? 'NORMAL';

    this.realtimeService.registerEmployee(payload.branchId, {
      employeeId: payload.employeeId,
      employeeName: payload.employeeName ?? null,
      branchId: payload.branchId,
      kioskMode: payload.kioskMode ?? 'NORMAL',
      lastSeen: new Date().toISOString(),
    });

    this.server.to(`branch:${payload.branchId}`).emit('employee.connected', {
      employeeId: payload.employeeId,
      employeeName: payload.employeeName ?? null,
      branchId: payload.branchId,
      kioskMode: payload.kioskMode ?? 'NORMAL',
      lastSeen: new Date().toISOString(),
    });

    this.logger.info(
      {
        event: 'ws.employee.joined',
        employeeId: payload.employeeId,
        branchId: payload.branchId,
        kioskMode: payload.kioskMode ?? 'NORMAL',
      },
      'Employee joined room',
    );

    return { joined: payload.employeeId };
  }

  // ── Kiosk Mode Set ────────────────────────────────────────────────────────

  @SubscribeMessage('kiosk.set')
  async handleKioskSet(
    @MessageBody()
    payload: {
      employeeId: string;
      branchId: string;
      mode: 'NORMAL' | 'KIOSK';
      setBy: string;
      timestamp: string;
    },
  ) {
    if (!payload?.employeeId || !payload?.mode) {
      return { error: 'Invalid kiosk.set payload' };
    }

    this.realtimeService.updateEmployeeKioskMode(payload.employeeId, payload.mode);

    this.server.to(`employee:${payload.employeeId}`).emit('kiosk.set', payload);

    this.logger.info(
      {
        event: 'ws.kiosk.mode_set',
        employeeId: payload.employeeId,
        mode: payload.mode,
        setBy: payload.setBy,
      },
      'Kiosk mode updated',
    );
  }

  // ── Kiosk Exit Attempts ───────────────────────────────────────────────────

  @SubscribeMessage('kiosk.exit_attempt')
  handleKioskExitAttempt(@MessageBody() payload: KioskExitAttemptPayload) {
    this.logger.warn(
      {
        event: 'ws.kiosk.exit_attempt',
        employeeId: payload.employeeId,
        branchId: payload.branchId,
        attemptCount: payload.attemptCount,
      },
      'Kiosk exit attempt detected',
    );

    this.realtimeService.emitKioskExitAttempt(payload);
  }
}
