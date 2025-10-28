import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/user.entity';
import {Task  } from './task/tasks.entity';
import { UserService } from './user/user.service';
import { TaskService } from './task/task.service';
import { UserModule } from './user/user.module';
import { TaskModule } from './task/task.module';
import { AuthModule } from './auth/auth.module';



@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'postgres', // Change to mysql or sqlite if needed
      host: 'localhost',
      port: 5432, // 3306 for MySQL
      username: 'postgres',
      password: 'Benjamin1310',
      database: 'postgres',
      entities: [User,Task], // Or use: [__dirname + '/**/*.entity{.ts,.js}']
      synchronize: true, // Auto-creates tables in dev (disable in production)
    }),
    
    UserModule,
    TaskModule,
    AuthModule,
    
  ],
  controllers: [AppController],
  providers: [AppService ],
})
export class AppModule {}
