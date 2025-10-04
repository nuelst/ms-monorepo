import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MICROSERVICE_CLIENTS } from 'constants/ms-clients';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrdersController } from './orders/orders.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: MICROSERVICE_CLIENTS.ORDER_SERVICE,
        transport: Transport.TCP,

        options: {
          port: 3004
          // host : seria o IP do ms

        }
      },
      {
        name: MICROSERVICE_CLIENTS.PRODUCT_SERVICE,
        transport: Transport.TCP,

        options: {
          port: 3003
          // host : seria o IP do ms

        }
      },
      {
        name: MICROSERVICE_CLIENTS.USER_SERVICE,
        transport: Transport.TCP,

        options: {
          port: 3002
          // host : seria o IP do ms

        }
      }
    ])
  ],
  controllers: [AppController, OrdersController],
  providers: [AppService],
})
export class AppModule { }
