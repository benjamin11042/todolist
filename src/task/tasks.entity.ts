
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import {  User} from '../user/user.entity';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({nullable:true})
  description:string;

  @Column()
  is_completed:boolean;

  @ManyToOne(() => User, (user) => user.tasks)
  user: User;
}
