import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('employees')
export class Employee {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @Column()
  hourlyRate: number;
}