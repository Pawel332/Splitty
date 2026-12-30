import { MigrationInterface, QueryRunner } from "typeorm";

export class InitExtensions1798631408420 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "citext"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query(`DROP EXTENSION IF EXISTS "citext"`);
    }

}
