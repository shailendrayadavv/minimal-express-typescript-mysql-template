import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  DeleteDateColumn,
} from "typeorm";
import { SubDivision } from "./sub-division.entity";
import { Project } from "./project.entity";

@Entity("community")
export class Community {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true, length: 512 })
  image: string;

  @ManyToOne(() => SubDivision, (subDivision) => subDivision.communities, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "sub_division_id" })
  subDivision: SubDivision;

  @Column({ default: "SYSTEM" })
  created_by: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  created_at: Date;

  @DeleteDateColumn({ nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => Project, (project) => project.community)
  projects: Project[];
}
