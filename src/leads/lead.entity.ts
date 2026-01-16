import { Summary } from 'src/summaries/summary.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Lead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: false,
  })
  firstName: string;

  @Column({
    nullable: false,
  })
  lastName: string;

  @Column({
    nullable: false,
    unique: true,
  })
  email: string;

  @Column({
    nullable: false,
  })
  phone: string;

  @Column({
    nullable: true,
  })
  isManual: boolean;

  @Column({
    type: 'int',
    nullable: true,
  })
  age: number | null;

  @OneToMany(() => Summary, (summary) => summary.lead)
  summaries: Summary[];
}
