import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Employee } from './employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
  constructor(private dataSource: DataSource) {}

  private get repo() {
    return this.dataSource.getMongoRepository(Employee);
  }

  async create(dto: CreateEmployeeDto): Promise<Employee> {
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException('startTime must be before endTime');
    }
    const employee = this.repo.create(dto);
    return await this.repo.save(employee);
  }

  async findAll(): Promise<Employee[]> {
    return await this.repo.find();
  }

  async findOne(id: string): Promise<Employee> {
    const employee = await this.repo.findOneBy({ _id: new ObjectId(id) });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async update(id: string, dto: UpdateEmployeeDto): Promise<Employee> {
    const employee = await this.findOne(id);

    const newStart = dto.startTime || employee.startTime;
    const newEnd = dto.endTime || employee.endTime;
    if (newStart >= newEnd) {
      throw new BadRequestException('startTime must be before endTime');
    }

    await this.repo.updateOne({ _id: new ObjectId(id) }, { $set: dto });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const result = await this.repo.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      throw new NotFoundException('Employee not found');
    }
  }

  async calculateWorkedHours(id: string): Promise<number> {
    const employee = await this.findOne(id);
    const diffMs = employee.endTime.getTime() - employee.startTime.getTime();
    return Number((diffMs / (1000 * 60 * 60)).toFixed(4));
  }

  async calculateSalary(id: string): Promise<number> {
    const hours = await this.calculateWorkedHours(id);
    const employee = await this.findOne(id);
    return Number((hours * employee.hourlyRate).toFixed(2));
  }

  async calculateTax(id: string): Promise<number> {
    const salary = await this.calculateSalary(id);
    return Number((salary * 0.09).toFixed(2));
  }
}