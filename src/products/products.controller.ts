import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';

@Controller('products')
export class ProductsController {
    constructor() { }

    @Post()
    createProducts() {
        return 'Crea un producto';
    }

    @Get()
    findAllProducts() {
        return 'HOli';
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return 'Hola' + id
    }

    @Delete(':id')
    deleteProduct(@Param('id', ParseIntPipe) id: number) {
        return 'Eliminar ' + id;
    }

    @Patch(':id')
    patchProduct(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: any
    ) {
        return 'Patcheadno '+ id;
    }
}
