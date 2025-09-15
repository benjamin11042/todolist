import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private userrepo:Repository<User>){}
    
    async findall(): Promise<User[]>{
      return await this.userrepo.find({
        relations:['tasks']
      });  
    }

    async findone(id:number):Promise<User|null>{
        return this.userrepo.findOne({
            where:{id},
            relations:['tasks']
        });
    }
    async create(createuserdto:CreateUserDto):Promise<User>{
        return await this.userrepo.save(createuserdto)
    }
    async update(id:number,updateuserdto:UpdateUserDto):Promise<User>{
        const user= await this.userrepo.findOne({where:{id}});

        if(!user){
            throw new NotFoundException(`User with ID ${id} not found `)
        }
        Object.assign(user,updateuserdto)
        return await this.userrepo.save(user)
    }
    async delete(id: number): Promise<void> {
    const result = await this.userrepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }

}
