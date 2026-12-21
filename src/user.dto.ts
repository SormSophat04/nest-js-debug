import { IsEmail, IsString, Matches, MaxLength } from 'class-validator';

export class UserDto {
  @IsString()
  @Matches(/\S/, { message: 'name must contain a non-space character' })
  @MaxLength(100)
  name!: string;

  @IsEmail()
  email!: string;
}
