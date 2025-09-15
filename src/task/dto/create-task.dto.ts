import { IsBoolean, IsInt, IsOptional, IsString } from "class-validator";

export class CreateTaskDto{
    @IsString()
    title:string;

    @IsString()
    @IsOptional()
    description?:string;
    
    @IsBoolean()
    is_completed:boolean;
    
    @IsInt()
    userId:number;
        
}