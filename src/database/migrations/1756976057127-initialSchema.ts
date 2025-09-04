import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1756976057127 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Users table
    await queryRunner.query(`
      CREATE TABLE users (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_by VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_by VARCHAR(255) DEFAULT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL
      ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);

    // Division table
    await queryRunner.query(`
      CREATE TABLE division (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        created_by VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL
      ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);

    // Sub-division table
    await queryRunner.query(`
      CREATE TABLE sub_division (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        division_id INT NOT NULL,
        created_by VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL,
        CONSTRAINT fk_subdivision_division FOREIGN KEY (division_id) REFERENCES division(id) ON DELETE CASCADE
      ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);

    // Community table
    await queryRunner.query(`
      CREATE TABLE community (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(512) DEFAULT NULL,
        sub_division_id INT NOT NULL,
        created_by VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL,
        CONSTRAINT fk_community_subdivision FOREIGN KEY (sub_division_id) REFERENCES sub_division(id) ON DELETE CASCADE
      ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);

    // Role table
    await queryRunner.query(`
      CREATE TABLE role (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        deleted_at DATETIME DEFAULT NULL
      ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
    `);

    // Role-User Mapping table
    await queryRunner.query(`
      CREATE TABLE role_user_mapping (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        role_id INT NOT NULL,
        created_by VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        deleted_at DATETIME DEFAULT NULL,
        CONSTRAINT fk_role_user_mapping_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        CONSTRAINT fk_role_user_mapping_role FOREIGN KEY (role_id) REFERENCES role(id) ON DELETE CASCADE,
        UNIQUE KEY uq_user_role (user_id, role_id)
        ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
        `);

    // Project table
    await queryRunner.query(`
      CREATE TABLE project (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        community_id INT NOT NULL,
        executable_path VARCHAR(512) NOT NULL,
        image VARCHAR(512) DEFAULT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        created_by VARCHAR(255) NOT NULL,
        deleted_at DATETIME DEFAULT NULL,
        CONSTRAINT fk_project_community FOREIGN KEY (community_id) REFERENCES community(id) ON DELETE CASCADE
        ) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
        `);

    //master data
    await queryRunner.query(
      "INSERT INTO role(id, name) VALUES(1, 'SUPER_ADMIN'), (2, 'ADMIN'), (3, 'USER');"
    );

    await queryRunner.query(`
     INSERT INTO users(id, name, email, password, created_by) VALUES (1,"Super Admin","director@epixelstudio.com","$2b$10$rzmpI1vCMAOYGsrGeKMQJeZNq0KzRGntOOSd1b.bovzA52zDJlxdq","ADVANCED ACCESS");  
    `);

    await queryRunner.query(
      `INSERT INTO role_user_mapping(id, created_by, user_id, role_id) VALUES (1,"ADVANCED ACCESS",1,1);`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop in reverse order to respect FK constraints
    await queryRunner.query("DROP TABLE project;");
    await queryRunner.query("DROP TABLE role_user_mapping;");
    await queryRunner.query("DROP TABLE role;");
    await queryRunner.query("DROP TABLE community;");
    await queryRunner.query("DROP TABLE sub_division;");
    await queryRunner.query("DROP TABLE division;");
    await queryRunner.query("DROP TABLE users;");
  }
}
