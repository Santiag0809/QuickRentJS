import { IsString, isNumber, IsPositive, MinLength, isString, IsNumber } from "class-validator";

export class CreateToolDto {
    @IsString()
    @MinLength(3)
    name!: string;

    @IsString()
    brand!: string;

    @IsString()
    serialNumber!: string;

    @IsNumber()
    @IsPositive()
    dailyRate!: number;

    @IsNumber()
    categoryId!: number;

}
