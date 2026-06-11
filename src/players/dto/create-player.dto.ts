import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUrl,
  Min,
  ValidateNested,
} from 'class-validator';

export class PlayerCountryDto {
  @IsUrl()
  picture: string;

  @IsString()
  @IsNotEmpty()
  code: string;
}

export class PlayerDataDto {
  @IsInt()
  @Min(1)
  rank: number;

  @IsInt()
  @Min(0)
  points: number;

  @IsInt()
  @Min(1)
  weight: number;

  @IsInt()
  @Min(1)
  height: number;

  @IsInt()
  @Min(0)
  age: number;

  @IsArray()
  @IsIn([0, 1], { each: true })
  last: number[];
}

export class CreatePlayerDto {
  @IsString()
  @IsNotEmpty()
  firstname: string;

  @IsString()
  @IsNotEmpty()
  lastname: string;

  @IsString()
  @IsNotEmpty()
  shortname: string;

  @IsString()
  @IsNotEmpty()
  sex: string;

  @ValidateNested()
  @Type(() => PlayerCountryDto)
  country: PlayerCountryDto;

  @IsUrl()
  picture: string;

  @ValidateNested()
  @Type(() => PlayerDataDto)
  data: PlayerDataDto;
}
