import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  DeleteDateColumn,
} from "typeorm";
import { Division } from "./division.entity";
import { Community } from "./community.entity";

@Entity("sub_division")
export class SubDivision {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Division, (division) => division.subDivisions, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "division_id" })
  division: Division;

  @Column()
  created_by: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  created_at: Date;

  @DeleteDateColumn({ nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => Community, (community) => community.subDivision)
  communities: Community[];
}
