import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedDefaultUser1778371200000 implements MigrationInterface {
  name = 'SeedDefaultUser1778371200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO \`roles\` (id, name, created_by, created_at, updated_at)
      SELECT UUID(), 'superadmin', 'system', NOW(), NOW()
      WHERE NOT EXISTS (
        SELECT 1 FROM \`roles\` WHERE name = 'superadmin'
      )
    `);

    await queryRunner.query(`
      INSERT INTO \`users\`
        (id, firstName, lastName, dni, email, username, password, role_id, created_by, created_at, updated_at)
      SELECT
        UUID(),
        'Harold',
        'Corp',
        '00000000',
        'haroldcorp@jsoncorp.com',
        'haroldcorp',
        '$2b$10$91r2hC3coRBUzoC1usekNu2LbFahpYIgKfcX6DzUs284UfQrd6M5y',
        r.id,
        'system',
        NOW(),
        NOW()
      FROM \`roles\` r
      WHERE r.name = 'superadmin'
        AND NOT EXISTS (
          SELECT 1 FROM \`users\` WHERE username = 'haroldcorp'
        )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM \`users\` WHERE username = 'haroldcorp'`);
    await queryRunner.query(`DELETE FROM \`roles\` WHERE name = 'superadmin'`);
  }
}
