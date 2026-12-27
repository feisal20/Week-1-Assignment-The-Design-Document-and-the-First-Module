import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community', () => {
    const created = service.create({
      name: 'Dagahaley Youth',
      description: 'A youth community',
      type: 'Youth',
    });
    expect(created.id).toBeDefined();
    expect(created.name).toBe('Dagahaley Youth');
    expect(created.createdAt).toBeInstanceOf(Date);
  });

  it('lists communities and filters by name without case sensitivity', () => {
    service.create({ name: 'Dagahaley Youth', description: 'Youth', type: 'Youth' });
    service.create({ name: 'Readers Club', description: 'Books', type: 'Education' });

    expect(service.findAll()).toHaveLength(2);
    expect(service.findAll('DAGAHALEY')).toHaveLength(1);
    expect(service.findAll('missing')).toHaveLength(0);
  });

  it('throws NotFoundException when an id does not exist', () => {
    expect(() => service.findOne('unknown-id')).toThrow(NotFoundException);
  });

  it('returns a community by id', () => {
    const created = service.create({ name: 'Readers Club', description: 'Books', type: 'Education' });
    expect(service.findOne(created.id)).toEqual(created);
  });
});