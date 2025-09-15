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
        
        async findall(): Promise<Task[]>{
          return await this.taskrepo.find({
            relations:['user']
          });  
        }
    
        async findone(id:number):Promise<Task|null>{
            return this.taskrepo.findOne({
                where:{id},
                relations:['user']
            });
        }
        async create(createtaskdto:CreateTaskDto):Promise<Task>{
           const user = await this.userrepo.findOne({ where: { id: createtaskdto.userId } });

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
        
    async update(id:number,updatetaskdto:UpdateTaskDto):Promise<Task>{
            const task= await this.taskrepo.findOne({where:{id}});
    
            if(!task){
                throw new NotFoundException(`Task with ID ${id} not found `)
            }
            Object.assign(task,updatetaskdto)
            return await this.taskrepo.save(task)
        }
        async delete(id: number): Promise<void> {
        const result = await this.taskrepo.delete(id);
    
        if (result.affected === 0) {
          throw new NotFoundException(`Task with ID ${id} not found`);
        }
      }
    
}
