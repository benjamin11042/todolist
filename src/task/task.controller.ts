import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './tasks.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('task')
export class TaskController {
    constructor(private readonly taskservice:TaskService){}

    @Get()
    findall():Promise<Task[]>{
        return this.taskservice.findall();
    }

    @Get(':id')
    findone(@Param('id') param:number):Promise<Task|null>{
        return this.taskservice.findone(param);
    }

    @Post()
    create(@Body() createtaskdto:CreateTaskDto,):Promise<Task>{
        return this.taskservice.create(createtaskdto);
    }
    @Put(':id')
    update(@Body() updatetaskdto:UpdateTaskDto, @Param('id') param:number):Promise<Task>{
        return this.taskservice.update(param,updatetaskdto);
    }
    @Delete(':id')
    delete(@Param('id') param:number):Promise<void>{
        return this.taskservice.delete(param);
    }
}
