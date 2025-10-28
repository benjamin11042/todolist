import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards, UsePipes, ValidationPipe,Request } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './tasks.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('task')
export class TaskController {
    constructor(private readonly taskservice:TaskService){}

   @Get()
    findall(@Request() req):Promise<Task[]>{
       return this.taskservice.findall(req.user.sub);
    }

    @Get(':id')
    findone(@Request()req, @Param('id') param:number):Promise<Task|null>{
        return this.taskservice.findone(param,req.user.sub);
    }

    @Post()
    @UsePipes(new ValidationPipe())
    create(@Request()req,@Body() createtaskdto:CreateTaskDto,):Promise<Task>{
        return this.taskservice.create(createtaskdto,req.user.sub);
    }
    @Put(':id')
    update(@Request()req,@Body() updatetaskdto:UpdateTaskDto, @Param('id') param:number):Promise<Task>{
        return this.taskservice.update(param,updatetaskdto,req.user.sub);
    }
    @Delete(':id')
    delete(@Request()req,@Param('id') param:number):Promise<void>{
        return this.taskservice.delete(param,req.user.sub);
    }
}
