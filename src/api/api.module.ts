import { Module } from '@nestjs/common';
import { ShopModule } from './shop/shop.module';
import { UserModule } from './user/user.module';

@Module({ imports: [UserModule, ShopModule] })
export class ApiModule {}
