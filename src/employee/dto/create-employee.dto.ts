import { IsDate, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEmployeeDto {
  @Type(() => Date)
  @IsDate()
  startTime: Date;

  @Type(() => Date)
  @IsDate()
  endTime: Date;

  @IsNumber()
  hourlyRate: number;
}