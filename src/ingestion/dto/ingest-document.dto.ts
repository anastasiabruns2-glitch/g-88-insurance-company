import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { Transform, TransformFnParams } from 'class-transformer';

export class IngestDocumentDto {
  @IsString()
  @IsNotEmpty()
  insuranceType: string;

  // { "departments": [ "insurance", "claims" ] }
  // { "departments": "insurance" }
  @Transform(({ value }: TransformFnParams): string[] =>
    Array.isArray(value) ? value : [value],
  )
  @IsArray()
  @IsNotEmpty()
  departments: string[];

  @IsString()
  @IsNotEmpty()
  language: string;
}
