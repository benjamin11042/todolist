import { Controller,Get,Post,Put,Delete, Param, Body, } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
    constructor(private readonly userservice:UserService){}

    @Get()
    findall():Promise<User[]>{
        return this.userservice.findall();
    }

    @Get(':email')
    findone(@Param('email') param:string):Promise<User|null>{
        return this.userservice.findone(param)
    }

    @Post()
    create(@Body() createuserdto:CreateUserDto):Promise<User>{
        return this.userservice.create(createuserdto)
    }
    @Put(':id')
    update(@Body() updateuserdto:UpdateUserDto, @Param('id') param:number):Promise<User>{
        return this.userservice.update(param,updateuserdto)
    }
    @Delete(':id')
    delete(@Param('id') param:number):Promise<void>{
        return this.userservice.delete(param)
    }

}
