import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BasketItem, PairingService } from '../services/pairing.service';

@Controller('pairing')
export class PairingController {
  constructor(private readonly pairingService: PairingService) {}

  // Returns the full pairing map for a product — which sizes pair with which.
  // Used by the admin panel and employee app to display pairing info.
  @Get('map/:productId')
  async getPairingMap(@Param('productId') productId: string) {
    return this.pairingService.getProductPairingMap(productId);
  }

  // Validates a wholesale basket before a sale is confirmed.
  // Called by the employee app at point of sale for wholesale customers.
  //
  // Body: { locationId, basket: [{ variantId, quantity }] }
  // Returns: { valid, errors, warnings }
  @Post('validate/:productId')
  async validateBasket(
    @Param('productId') productId: string,
    @Body() body: { locationId: string; basket: BasketItem[] },
  ) {
    return this.pairingService.validateWholesaleBasket({
      productId,
      locationId: body.locationId,
      basket: body.basket,
    });
  }
}
