import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  DeleteDateColumn,
} from "typeorm";
import { Community } from "./community.entity";

@Entity("project")
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Community, (community) => community.projects, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "community_id" })
  community: Community;

  @Column({ length: 512 })
  executable_path: string;

  @Column({ nullable: true, length: 512 })
  image: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  created_at: Date;

  @Column({ default: "SYSTEM" })
  created_by: string;

  @DeleteDateColumn({ nullable: true })
  deleted_at: Date | null;
}
