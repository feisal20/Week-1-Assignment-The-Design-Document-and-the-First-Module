import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';
import { CreateCommunityDto } from './create-community.dto';

@Injectable()
export class CommunitiesService {
  // Week 1 storage: in-memory array. Week 2 will replace this with MongoDB.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return [...this.communities];

    const term = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" was not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}