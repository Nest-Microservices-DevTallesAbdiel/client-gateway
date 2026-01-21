import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Inject, Query, BadRequestException } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { PRODUCT_SERVICE } from 'src/config/services';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
    constructor(
        @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy,
    ) { }

    @Post()
    createProducts(@Body() createProductDto: CreateProductDto) {
        return this.productsClient.send({ cmd: 'create_product' }, createProductDto);
    }

    @Get()
    findAllProducts(@Query() paginationDto: PaginationDto) {
        return this.productsClient.send({ cmd: 'find_all_products' }, paginationDto);
        /**
         * send: envia y espera respuesta
         * emit: envia y no espera respuesta
         */
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {

        //V1. Esto es lo mismo que la V2. Tú decides cuál v usar
        return this.productsClient.send({ cmd: 'find_one_product' }, { id })
            .pipe(
                catchError(err => { throw new RpcException(err) })
            )

        //V2.
        // try {
        //     const product = await firstValueFrom(
        //         this.productsClient.send({ cmd: 'find_one_product' }, { id })
        //     )
        //     return product;
        // } catch (error) {
        //     throw new RpcException(error);
        // }
    }

    @Patch(':id')
    patchProduct(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateProductDto: UpdateProductDto
    ) {
        return this.productsClient.send({ cmd: 'update_product' }, { id, ...updateProductDto })
            .pipe(
                catchError(err => { throw new RpcException(err) })
            )
    }

    @Delete(':id')
    deleteProduct(@Param('id', ParseIntPipe) id: number) {
        return this.productsClient.send({ cmd: 'delete_product' }, { id })
            .pipe(
                catchError(err => { throw new RpcException(err) })
            )
    }
}
