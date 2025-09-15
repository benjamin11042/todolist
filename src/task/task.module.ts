import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { Task } from './tasks.entity';
import { User } from 'src/user/user.entity';


@Module({
    imports:[TypeOrmModule.forFeature([Task,User])],
    controllers:[TaskController],
    providers:[TaskService],
    exports:[TaskService]
})
export class TaskModule {}
