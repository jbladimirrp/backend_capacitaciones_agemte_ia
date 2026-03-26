import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('usuarios')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAllUsuarios() {
    return this.appService.getHello();
  }

  @Get(':id')
  getUsuarioById(@Param('id') id: string) {
    return `Usuario encontrado con ID: ${id}`;
  }
}