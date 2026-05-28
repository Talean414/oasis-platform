#!/bin/bash
set -e
ROOT=~/projects/oasis-platform

# ── 1. inventory-proxy.service.ts — add size group methods ───────────────────
# Add before the closing brace of the class

PROXY="$ROOT/services/api-gateway/src/proxies/inventory-proxy.service.ts"
# Insert before last closing brace
python3 - "$PROXY" << 'PY'
import sys
f = open(sys.argv[1])
content = f.read()
f.close()
insert = '''
  async createSizeGroup(productId: string, data: any) {
    return this.post(`${this.baseUrl}/api/products/${productId}/size-groups`, data);
  }

  async listSizeGroups(productId: string) {
    return this.get(`${this.baseUrl}/api/products/${productId}/size-groups`);
  }

  async updateSizeGroup(groupId: string, data: any) {
    return this.patch(`${this.baseUrl}/api/products/size-groups/${groupId}`, data);
  }
'''
# Insert before the last closing brace
idx = content.rfind('\n}')
content = content[:idx] + insert + content[idx:]
open(sys.argv[1], 'w').write(content)
print("proxy updated")
PY

# ── 2. gateway.controller.ts — add size group routes + fix EMPLOYEE role ─────
GATEWAY="$ROOT/services/api-gateway/src/modules/gateway/gateway.controller.ts"
python3 - "$GATEWAY" << 'PY'
import sys
f = open(sys.argv[1])
content = f.read()
f.close()

# Fix EMPLOYEE role on inventory/:branchId
content = content.replace(
  "@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')\n  async getShelfStock(",
  "@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')\n  async getShelfStock("
)

# Add size group routes before last closing brace
insert = '''
  // ── Size groups ─────────────────────────────────────────────────────────

  @Post('products/:id/size-groups')
  @Roles('SUPER_ADMIN')
  async createSizeGroup(@Param('id') productId: string, @Body() body: any) {
    return this.inventoryProxy.createSizeGroup(productId, body);
  }

  @Get('products/:id/size-groups')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listSizeGroups(@Param('id') productId: string) {
    return this.inventoryProxy.listSizeGroups(productId);
  }

  @Patch('products/size-groups/:groupId')
  @Roles('SUPER_ADMIN')
  async updateSizeGroup(@Param('groupId') groupId: string, @Body() body: any) {
    return this.inventoryProxy.updateSizeGroup(groupId, body);
  }
'''
idx = content.rfind('\n}')
content = content[:idx] + insert + content[idx:]
open(sys.argv[1], 'w').write(content)
print("gateway updated")
PY

# ── 3. api.ts — add SizeGroup type + API functions ───────────────────────────
API="$ROOT/apps/admin/src/services/api.ts"
python3 - "$API" << 'PY'
import sys
f = open(sys.argv[1])
content = f.read()
f.close()

# Add SizeGroup type after ProductVariant type
size_group_type = '''
export interface ProductSizeGroup {
  id: string;
  productId: string;
  name: string;
  sizeRunMin: number;
  sizeRunMax: number;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  leniencyScope: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  variants: ProductVariant[];
}

'''
content = content.replace(
  'export interface Product {',
  size_group_type + 'export interface Product {'
)

# Add sizeGroups to Product type
content = content.replace(
  '  variants: ProductVariant[];\n}',
  '  variants: ProductVariant[];\n  sizeGroups: ProductSizeGroup[];\n}',
  1  # only first occurrence
)

# Add API functions before the LOW STOCK ALERTS section
new_fns = '''
// ─────────────────────────────────────────────────────────────
// SIZE GROUPS
// ─────────────────────────────────────────────────────────────

export async function createSizeGroup(
  productId: string,
  payload: {
    name: string;
    sizeRunMin: number;
    sizeRunMax: number;
    price: number;
    pairingRuleApplies?: boolean;
    pairingLeniencyEnabled?: boolean;
    leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  },
) {
  const { data } = await api.post(`/products/${productId}/size-groups`, payload);
  return data as ProductSizeGroup;
}

export async function listSizeGroups(productId: string) {
  const { data } = await api.get(`/products/${productId}/size-groups`);
  return data as ProductSizeGroup[];
}

export async function updateSizeGroup(
  groupId: string,
  payload: {
    pairingRuleApplies?: boolean;
    pairingLeniencyEnabled?: boolean;
    leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  },
) {
  const { data } = await api.patch(`/products/size-groups/${groupId}`, payload);
  return data as ProductSizeGroup;
}

'''
content = content.replace(
  '// ─────────────────────────────────────────────────────────────\n// LOW STOCK ALERTS',
  new_fns + '// ─────────────────────────────────────────────────────────────\n// LOW STOCK ALERTS'
)

open(sys.argv[1], 'w').write(content)
print("api.ts updated")
PY

# ── 4. employee.service.ts — add sizeGroups to ProductResult ─────────────────
EMP="$ROOT/apps/employee/src/services/employee.service.ts"
python3 - "$EMP" << 'PY'
import sys
f = open(sys.argv[1])
content = f.read()
f.close()

# Add SizeGroup type
size_group_type = '''export interface ProductSizeGroupInfo {
  id: string;
  name: string;
  sizeRunMin: number;
  sizeRunMax: number;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  leniencyScope: string;
  variants: ProductVariant[];
}

'''
content = content.replace(
  'export interface ProductResult {',
  size_group_type + 'export interface ProductResult {'
)

# Add sizeGroups field to ProductResult
content = content.replace(
  '  pairingLeniencyEnabled: boolean;\n  variants: ProductVariant[];\n}',
  '  pairingLeniencyEnabled: boolean;\n  variants: ProductVariant[];\n  sizeGroups: ProductSizeGroupInfo[];\n}'
)

open(sys.argv[1], 'w').write(content)
print("employee.service.ts updated")
PY

echo "All patches applied"
