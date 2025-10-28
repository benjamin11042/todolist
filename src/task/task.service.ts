import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './tasks.entity';
import { Repository } from 'typeorm';
import { User } from 'src/user/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
    constructor(@InjectRepository(Task) private taskrepo:Repository<Task>,@InjectRepository(User) private readonly userrepo:Repository<User>){}
        
       async findall(userId: number) {
    return this.taskrepo.find({ where: { user: { id: userId } } });
  }
        
    
        async findone(id:number,userId: number):Promise<Task|null>{
            return this.taskrepo.findOne({
                where: { id, user: { id: userId } }
            });
        }
        async create(createtaskdto:CreateTaskDto,userId:number):Promise<Task>{
           const user = await this.userrepo.findOne({ where: { id:userId } });

          if (!user) {
         throw new NotFoundException(`User with ID ${createtaskdto.userId} not found`);
        }

         const task = this.taskrepo.create({
          title: createtaskdto.title,
          description: createtaskdto.description,
         is_completed: createtaskdto.is_completed ?? false,
            user,
        });

      return await this.taskrepo.save(task);
     }
        
    async update(id:number,updatetaskdto:UpdateTaskDto,userId:number):Promise<Task>{
            const task= await this.taskrepo.findOne({where:{id,user:{id:userId}}});
    
            if(!task){
                throw new NotFoundException(`Task with ID ${id} not found `)
            }
            Object.assign(task,updatetaskdto)
            return await this.taskrepo.save(task)
        }
        async delete(id: number,userId:number): Promise<void> {
        const result = await this.taskrepo.delete({id,user:{id:userId}});
    
        if (result.affected === 0) {
          throw new NotFoundException(`Task with ID ${id} not found`);
        }
      }
    
}
