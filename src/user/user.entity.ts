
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

  @OneToMany(() => Task, (tasks) => tasks.user) // 1 Function that returns the related entity (Task)
                           //     - Using a function avoids circular dependency issues
                           //     - Tells TypeORM that this relationship is with the Task entity

                           //function 2 Defines the inverse side of the relationship
                           //     - 'task' represents one Task entity
                           //     - 'task.user' points to the property in the Task entity
                           //       that links back to this User entity
                          
  tasks: Task[];
}
