// infrastructure/shared/metrics.module.ts
// Copy this file to each service's src/ and import in AppModule.
//
// Install in each service:
//   pnpm add @willsoto/nestjs-prometheus prom-client
//
import { Module } from '@nestjs/common';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';

@Module({
  imports: [
    PrometheusModule.register({
      // Exposes GET /api/metrics (respects the global prefix set in main.ts)
      path: 'metrics',
      defaultMetrics: {
        enabled: true, // process memory, CPU, event loop lag, GC stats
      },
    }),
  ],
})
export class MetricsModule {}
