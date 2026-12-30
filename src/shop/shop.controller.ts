import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	ParseUUIDPipe,
} from '@nestjs/common';
import { ShopService } from './shop.service';
import { CreateShopDto, UpdateShopDto } from './dto/shop.dto';

@Controller('shop')
export class ShopController {
	constructor(private readonly shopService: ShopService) {}

	@Get()
	findAll() {
		return this.shopService.findAll();
	}

	@Get(':id')
	findOne(@Param('id', ParseUUIDPipe) id: string) {
		return this.shopService.findOne(id);
	}

	@Post()
	create(@Body() dto: CreateShopDto) {
		return this.shopService.create(dto);
	}

	@Patch(':id')
	update(
		@Param('id', ParseUUIDPipe) id: string,
		@Body() updateShopDto: UpdateShopDto,
	) {
		return this.shopService.update(id, updateShopDto);
	}
}
