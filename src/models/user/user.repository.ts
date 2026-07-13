import { Model } from 'mongoose';
import { IUSer } from '../../common/interfaces/user.interface';
import { AbstractRepository } from '../abstract.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { User } from './user.schema';

@Injectable()
export class UserRepository extends AbstractRepository<IUSer> {
  constructor(@InjectModel(User.name) userModel: Model<IUSer>) {
    super(userModel);
  }
}
