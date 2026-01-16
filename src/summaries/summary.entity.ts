import { Lead } from 'src/leads/lead.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Summary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: false,
  })
  content: string;

  @Column({
    nullable: false,
  })
  nextAction: string;

  @ManyToOne(() => Lead, (lead) => lead.id, { nullable: false })
  @JoinColumn({ name: 'leadId' })
  lead: Lead;
}
