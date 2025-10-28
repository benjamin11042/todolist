import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards ,Request} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDTO } from './DTO/sign-in.dto';
import { RegisterDTO } from './DTO/register.dto';
import { AuthGuard } from './auth.guard';
import { TaskService } from 'src/task/task.service';

@Controller('auth')
export class AuthController {
    constructor(private authservice:AuthService, private taskservice:TaskService){}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() signindto:SignInDTO) :Promise<{ access_token: string }> {
    return this.authservice.signIn(signindto.email, signindto.password);
  }

@HttpCode(HttpStatus.OK)
    @Post('register')
  Register(@Body() registerdto:RegisterDTO): Promise<{  }> {
    return this.authservice.register(registerdto.name,registerdto.email, registerdto.password);
  }

 
}



