import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ToolsModule } from './tools/tools.module';
import { CategoriesModule } from './categories/categories.module';
import { CustomersModule } from './customers/customers.module';

@Module({
  imports: [ToolsModule, CategoriesModule, CustomersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
