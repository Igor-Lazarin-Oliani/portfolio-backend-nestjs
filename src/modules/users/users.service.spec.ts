import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';

const mockUser: User = {
  id: 'user-123',
  name: 'John Doe',
  email: 'john@example.com',
};

const mockRepository = {
  create: jest.fn().mockReturnValue(mockUser),
  save: jest.fn().mockResolvedValue(mockUser),
  findOne: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('deve criar um usuário com sucesso', async () => {
    const dto = { name: 'John Doe', email: 'john@example.com' };
    const user = await service.create(dto);

    expect(mockRepository.create).toHaveBeenCalledWith(dto);
    expect(mockRepository.save).toHaveBeenCalledWith(mockUser);
    expect(user).toEqual(mockUser);
  });

  it('deve lançar NotFoundException ao buscar usuário inexistente', async () => {
    mockRepository.findOne.mockResolvedValue(null);

    await expect(service.findOne('id-falso')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('deve retornar um usuário quando ele existir', async () => {
    mockRepository.findOne.mockResolvedValue(mockUser);

    const user = await service.findOne('user-123');

    expect(user).toEqual(mockUser);
    expect(mockRepository.findOne).toHaveBeenCalledWith({
      where: { id: 'user-123' },
    });
  });
});
