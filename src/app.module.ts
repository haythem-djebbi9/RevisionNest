import { Module } from '@nestjs/common';
import { AppController } from './app.controller'
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppService } from './app.service';
import { EmployeeModule } from './employee/employee.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      url: 'mongodb://localhost:27017/employee_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, 
      // Crée automatiquement les collections

    }),
    EmployeeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
