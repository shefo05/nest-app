import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectId } from 'mongoose';

@Schema({ timestamps: true, discriminatorKey: 'role' })
export class User {
  _id: ObjectId;

  @Prop({ type: String, required: true, minLength: 2, maxLength: 20 })
  userName: string;

  @Prop({
    type: String,
  })
  password: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: String })
  phoneNumber: string;

  // @Prop({ type: String, enum: SYS_PROVIDER, default: SYS_PROVIDER.SYSTEM })
  // provider: SYS_PROVIDER;

  // @Prop({ type: String, enum: SYS_ROLE, default: SYS_ROLE.USER })
  // role: SYS_ROLE;
}
export const userSchema = SchemaFactory.createForClass(User);
