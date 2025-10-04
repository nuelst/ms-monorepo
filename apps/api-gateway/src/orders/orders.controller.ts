import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { MICROSERVICE_CLIENTS } from 'constants/ms-clients';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(MICROSERVICE_CLIENTS.ORDER_SERVICE)
    private ordersServiceClient: ClientProxy
  ) { }

  @Post()
  createOrder(@Body() order: any) {
    return this.ordersServiceClient.send("create_order", order)
  }
}
