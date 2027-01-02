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
import { CreateShopDto, ShopDto, UpdateShopDto } from './dto/shop.dto';
import {
	ApiConflictResponse,
	ApiCreatedResponse,
	ApiNotFoundResponse,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
} from '@nestjs/swagger';
import { API_ROUTES } from '../../common/enums/api-routes';

@ApiTags(API_ROUTES.SHOP)
@Controller(API_ROUTES.SHOP)
export class ShopController {
	constructor(private readonly shopService: ShopService) {}

	@ApiOperation({ summary: 'Get all shops or return empty array if none' })
	@ApiOkResponse({ type: [ShopDto], description: 'List of shops' })
	@Get()
	async findAll(): Promise<ShopDto[]> {
		return this.shopService.findAll();
	}

	@ApiOperation({ summary: 'Get shop by id' })
	@ApiOkResponse({ type: ShopDto, description: 'The found shop' })
	@ApiNotFoundResponse({ description: 'Shop not found' })
	@Get(':id')
	async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<ShopDto> {
		return this.shopService.findOne(id);
	}

	@ApiOperation({ summary: 'Create new shop' })
	@ApiCreatedResponse({
		type: ShopDto,
		description: 'Created shop response body',
	})
	@ApiConflictResponse({ description: 'Unique constraint is violated' })
	@Post()
	async create(@Body() dto: CreateShopDto): Promise<ShopDto> {
		return this.shopService.create(dto);
	}

	@ApiOperation({ summary: 'Update shop' })
	@ApiOkResponse({ type: ShopDto, description: 'Updated shop response body' })
	@ApiConflictResponse({ description: 'Unique constraint is violated' })
	@Patch(':id')
	async update(
		@Param('id', ParseUUIDPipe) id: string,
		@Body() updateShopDto: UpdateShopDto,
	): Promise<ShopDto> {
		return this.shopService.update(id, updateShopDto);
	}
}
