
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Task } from '../task/tasks.entity';

@Entity('users')
export class User{
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email:string;

  @Column()
  password:string;

  @OneToMany(() => Task, (tasks) => tasks.user)
  tasks: Task[];
}
