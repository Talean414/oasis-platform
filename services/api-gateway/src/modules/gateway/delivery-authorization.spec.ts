import 'reflect-metadata';
import { ForbiddenException } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { ROLES_KEY } from '../auth/decorators/roles.decorator';

describe('delivery configuration gateway authorization', () => {
  const proxy = { stationOptions: jest.fn(), updateStationOptions: jest.fn(), setDeliveryRouteActive: jest.fn(), importDeliveryZones: jest.fn(), setDeliveryCarrierActive: jest.fn(), deliveryZoneCards: jest.fn(), replaceDeliveryZoneCard: jest.fn(), importDeliveryStations: jest.fn(), routeRateCards: jest.fn(), replaceRouteRateCard: jest.fn(), listStorefrontDispatch: jest.fn(), storefrontDispatch: jest.fn(), storefrontDispatchPhoto: jest.fn(), updateStorefrontDispatch: jest.fn(), boutiqueStkObservations: jest.fn(), unresolvedBoutiquePrompts: jest.fn(), unlinkedStorefrontPayments: jest.fn(), storefrontCheckoutIssues: jest.fn(), storefrontSettings: jest.fn(), updateStorefrontSettings: jest.fn(), deliveryConfig: jest.fn(), createDeliveryChannel: jest.fn(), updateDeliveryChannel: jest.fn(), createDeliveryBranch: jest.fn(), updateDeliveryBranch: jest.fn(), replaceDeliveryTiers: jest.fn() };
  const inventory = { getDeliveryPacking: jest.fn(), setDeliveryPacking: jest.fn() };
  const controller = new GatewayController({} as any, proxy as any, inventory as any, {} as any);
  const user = (role: string, branchId: string) => ({ role, branchId, userId: 'test', email: '', sessionId: '' });
  it.each(['listStorefrontDispatch', 'storefrontDispatch', 'storefrontDispatchPhoto', 'updateStorefrontDispatch', 'storefrontCheckoutIssues', 'unlinkedStorefrontPayments', 'unresolvedBoutiquePrompts', 'boutiqueStkObservations', 'storefrontSettings', 'updateStorefrontSettings', 'getDeliveryPacking', 'setDeliveryPacking', 'deliveryConfig', 'createDeliveryChannel', 'updateDeliveryChannel', 'createDeliveryBranch', 'updateDeliveryBranch', 'replaceDeliveryTiers', 'routeRateCards', 'replaceRouteRateCard', 'importDeliveryStations', 'deliveryZoneCards', 'replaceDeliveryZoneCard', 'importDeliveryZones', 'setDeliveryCarrierActive', 'setDeliveryRouteActive', 'stationOptions', 'updateStationOptions'])('%s is limited to administrators', (method) => {
    expect(Reflect.getMetadata(ROLES_KEY, (GatewayController.prototype as any)[method])).toEqual(['SUPER_ADMIN', 'BRANCH_ADMIN']);
  });
  it('scopes station service edits and derives the actor', () => {
    controller.updateStationOptions(user('BRANCH_ADMIN', 'boutique'), 'station', { active: true, supportsPickup: true, supportsDoor: true, version: 1, actor: 'forged' });
    expect(proxy.updateStationOptions).toHaveBeenCalledWith('station', { active: true, supportsPickup: true, supportsDoor: true, version: 1, actor: 'test' });
    expect(() => controller.stationOptions(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
  });
  it('scopes zone imports and carrier activation and derives actor', () => {
    controller.importDeliveryZones(user('BRANCH_ADMIN', 'boutique'), { csv: 'data', dryRun: true, actor: 'forged' });
    expect(proxy.importDeliveryZones).toHaveBeenCalledWith({ csv: 'data', dryRun: true, previewHash: undefined, actor: 'test' });
    controller.setDeliveryRouteActive(user('BRANCH_ADMIN', 'boutique'), 'route', { active: false, version: 2, actor: 'forged' });
    expect(proxy.setDeliveryRouteActive).toHaveBeenCalledWith('route', { active: false, version: 2, actor: 'test' });
    expect(() => controller.setDeliveryRouteActive(user('BRANCH_ADMIN', 'kisii'), 'route', {})).toThrow(ForbiddenException);
    controller.setDeliveryCarrierActive(user('BRANCH_ADMIN', 'boutique'), 'id', { active: true, version: 0, actor: 'forged' });
    expect(proxy.setDeliveryCarrierActive).toHaveBeenCalledWith('id', { active: true, version: 0, actor: 'test' });
    expect(() => controller.importDeliveryZones(user('BRANCH_ADMIN', 'kisii'), {})).toThrow(ForbiddenException);
    expect(() => controller.setDeliveryCarrierActive(user('BRANCH_ADMIN', 'kisii'), 'id', {})).toThrow(ForbiddenException);
  });
  it('scopes zone-card edits and derives actor from JWT', () => {
    controller.replaceDeliveryZoneCard(user('BRANCH_ADMIN', 'boutique'), 'carrier', 'HIGHWAY_NEAR', { version: 1, rates: [], actor: 'forged' });
    expect(proxy.replaceDeliveryZoneCard).toHaveBeenCalledWith('carrier', 'HIGHWAY_NEAR', { version: 1, rates: [], actor: 'test' });
    expect(() => controller.deliveryZoneCards(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    expect(() => controller.replaceDeliveryZoneCard(user('BRANCH_ADMIN', 'kisii'), 'carrier', 'HIGHWAY_NEAR', {})).toThrow(ForbiddenException);
  });
  it('restricts station imports and takes actor from JWT', () => {
    controller.importDeliveryStations(user('BRANCH_ADMIN', 'boutique'), { csv: 'data', dryRun: true, actor: 'forged' });
    expect(proxy.importDeliveryStations).toHaveBeenCalledWith({ csv: 'data', dryRun: true, previewHash: undefined, actor: 'test' });
    expect(() => controller.importDeliveryStations(user('BRANCH_ADMIN', 'kisii'), {})).toThrow(ForbiddenException);
  });
  it('scopes route rates and derives actor from JWT', () => {
    controller.routeRateCards(user('BRANCH_ADMIN', 'boutique'));
    controller.replaceRouteRateCard(user('BRANCH_ADMIN', 'boutique'), 'route', { version: 2, rates: [], actor: 'forged' });
    expect(proxy.replaceRouteRateCard).toHaveBeenCalledWith('route', { version: 2, rates: [], actor: 'test' });
    expect(() => controller.routeRateCards(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    expect(() => controller.replaceRouteRateCard(user('BRANCH_ADMIN', 'kisii'), 'route', {})).toThrow(ForbiddenException);
  });
  it('scopes dispatch and derives the audit actor from the JWT', () => {
    controller.listStorefrontDispatch(user('BRANCH_ADMIN', 'boutique'), 'cursor');
    expect(proxy.listStorefrontDispatch).toHaveBeenCalledWith('cursor');
    expect(() => controller.listStorefrontDispatch(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    controller.storefrontDispatch(user('SUPER_ADMIN', 'kisii'), 'id');
    controller.storefrontDispatchPhoto(user('BRANCH_ADMIN', 'boutique'), 'id');
    expect(proxy.storefrontDispatchPhoto).toHaveBeenCalledWith('id');
    expect(() => controller.storefrontDispatchPhoto(user('BRANCH_ADMIN', 'kisii'), 'id')).toThrow(ForbiddenException);
    controller.updateStorefrontDispatch(user('BRANCH_ADMIN', 'boutique'), 'id', { status: 'DISPATCHED', waybill: 'WB', actualCostCents: 100, version: 0, updatedBy: 'forged' });
    expect(proxy.updateStorefrontDispatch).toHaveBeenCalledWith('id', { status: 'DISPATCHED', waybill: 'WB', actualCostCents: 100, version: 0, proof: undefined, updatedBy: 'test' });
    expect(() => controller.updateStorefrontDispatch(user('BRANCH_ADMIN', 'kisii'), 'id', {})).toThrow(ForbiddenException);
  });
  it('scopes the read-only reconciliation report to boutique admins', () => {
    controller.boutiqueStkObservations(user('BRANCH_ADMIN', 'boutique'), 'id');
    expect(proxy.boutiqueStkObservations).toHaveBeenCalledWith('id');
    expect(() => controller.boutiqueStkObservations(user('BRANCH_ADMIN', 'kisii'), 'id')).toThrow(ForbiddenException);
    controller.unresolvedBoutiquePrompts(user('BRANCH_ADMIN', 'boutique'), 'cursor');
    expect(proxy.unresolvedBoutiquePrompts).toHaveBeenCalledWith('cursor');
    expect(() => controller.unresolvedBoutiquePrompts(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    controller.unlinkedStorefrontPayments(user('BRANCH_ADMIN', 'boutique'), 'cursor');
    expect(proxy.unlinkedStorefrontPayments).toHaveBeenCalledWith('cursor');
    expect(() => controller.unlinkedStorefrontPayments(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
  });
  it('limits checkout recovery issues to boutique-scoped admins', () => {
    controller.storefrontCheckoutIssues(user('BRANCH_ADMIN', 'boutique'));
    controller.storefrontCheckoutIssues(user('SUPER_ADMIN', 'kisii'));
    expect(() => controller.storefrontCheckoutIssues(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    expect(proxy.storefrontCheckoutIssues).toHaveBeenCalledTimes(2);
  });
  it('uses the JWT identity for settings and rejects other branches', () => {
    controller.updateStorefrontSettings(user('BRANCH_ADMIN', 'boutique'), { catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: 1, updatedBy: 'forged' });
    expect(proxy.updateStorefrontSettings).toHaveBeenCalledWith({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: 1, updatedBy: 'test' });
    expect(() => controller.updateStorefrontSettings(user('BRANCH_ADMIN', 'oyugis'), {})).toThrow(ForbiddenException);
  });
  it('scopes packing edits and takes identity from the JWT', () => {
    controller.setDeliveryPacking(user('BRANCH_ADMIN', 'boutique'), 'variant', { weightGrams: 500, bulky: false, updatedBy: 'forged' });
    expect(inventory.setDeliveryPacking).toHaveBeenCalledWith('variant', { weightGrams: 500, bulky: false, updatedBy: 'test' });
    expect(() => controller.getDeliveryPacking(user('BRANCH_ADMIN', 'kisii'), 'variant')).toThrow(ForbiddenException);
  });
  it('allows boutique branch admins and super admins but rejects other branches', () => {
    controller.deliveryConfig(user('BRANCH_ADMIN', 'boutique'));
    controller.deliveryConfig(user('SUPER_ADMIN', 'kisii'));
    expect(() => controller.deliveryConfig(user('BRANCH_ADMIN', 'kisii'))).toThrow(ForbiddenException);
    expect(proxy.deliveryConfig).toHaveBeenCalledTimes(2);
  });
});
