import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  DeleteDateColumn,
} from "typeorm";
import { RoleUserMapping } from "./role-user-mapping.entity";

@Entity("role")
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @DeleteDateColumn({ nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => RoleUserMapping, (rum) => rum.role)
  roleMappings: RoleUserMapping[];
}
