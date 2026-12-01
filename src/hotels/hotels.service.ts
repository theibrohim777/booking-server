import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { UpdateHotelDto } from './dto/update-hotel.dto';
import { HotelEntity } from './entities/hotel.entity';

@Injectable()
export class HotelsService {
  constructor(
    @InjectRepository(HotelEntity)
    private readonly hotelRepo: Repository<HotelEntity>,
  ) {}

  create(dto: CreateHotelDto, userId?: number) {
    const hotel = this.hotelRepo.create({
      ...dto,
      owner_id: userId,
    });
    return this.hotelRepo.save(hotel);
  }

  findAll(city?: string) {
    if (city) {
      return this.hotelRepo.find({ where: { city } });
    }
    return this.hotelRepo.find();
  }

  async findOne(id: number) {
    const hotel = await this.hotelRepo.findOne({ where: { id } });
    if (!hotel) {
      throw new NotFoundException(`ID ${id} bo‘yicha mehmonxona topilmadi`);
    }
    return hotel;
  }

  async update(id: number, dto: UpdateHotelDto) {
    const hotel = await this.findOne(id);
    Object.assign(hotel, dto);
    return this.hotelRepo.save(hotel);
  }

  async remove(id: number) {
    const hotel = await this.findOne(id);
    await this.hotelRepo.remove(hotel);
    return { deleted: true, id };
  }
}