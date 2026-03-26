import { Controller, Get, Param } from '@nestjs/common'; // Importa Controller y Get

@Controller('usuarios') // <--- CAMBIA @Injectable() por @Controller('usuarios')
export class UsuariosController {
  private usuarios = [
    { id: 1, nombre: 'Juan', email: 'juan@gmail.com' },
    { id: 2, nombre: 'Maria', email: 'maria@gmail.com' },
    { id: 3, nombre: 'Pedro', email: 'pedro@gmail.com' },
  ];

  @Get() // <--- Agrega esto para que sepa que es una ruta GET
  findAll() {
    return this.usuarios;
  }

  @Get(':id') // <--- Agrega esto para buscar por ID
  findOne(@Param('id') id: string) {
    return this.usuarios.find(user => user.id === +id);
  }
}