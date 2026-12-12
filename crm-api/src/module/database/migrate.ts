import fs from 'fs';
import path from 'path';
import pool from '../../config/db.config.js';

const MIGRATIONS_DIR = path.join(process.cwd(), 'src/module');
const isFresh = process.argv.includes('--fresh');

const runMigrations = async () => {
  try {
    if (isFresh && process.env.NODE_ENV === 'production') {
        console.error('���?O BLOCKED! You cannot run --fresh in production. It will delete all data!');
        process.exit(1);
    }
    console.log(isFresh ? 'dY"��� FRESH Migration (Delete & Create)...' : 'dY", Migration Started...');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS _migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        executed_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    if (isFresh) {
      // saare tables delete ( _migrations ko chhod ke )
      console.log('dY-`���,? Deleting all old tables...');
      await pool.query(`
        DO $$ DECLARE
          r RECORD;
        BEGIN
          FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename != '_migrations') LOOP
            EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
          END LOOP;
        END $$;
      `);
      await pool.query('DELETE FROM _migrations');
      console.log('���o. All old tables deleted');
    }

    await pool.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto";');

    const getSqlFiles = (dir: string): string[] => {
      let files: string[] = [];
      if (!fs.existsSync(dir)) return files;
      const items = fs.readdirSync(dir);
      for (const item of items) {
        const fullPath = path.join(dir, item);
        if (fs.statSync(fullPath).isDirectory()) {
          files = files.concat(getSqlFiles(fullPath));
        } else if (item.endsWith('.sql')) {
          files.push(fullPath);
        }
      }
      return files.sort((a, b) => {
        const rank = (p: string) => {
          const name = path.basename(p).toLowerCase();
          if (name.endsWith('.schema.sql')) {
            if (name.includes('workspace_members')) return 1;
            if (name.includes('customer')) return 2;
            if (name.includes('lead')) return 3;
            return 0;
          }
          if (name.includes('migration')) return 4;
          return 2;
        };
        const ra = rank(a);
        const rb = rank(b);
        if (ra !== rb) return ra - rb;
        return a.localeCompare(b);
      });
    };

    const sqlFiles = getSqlFiles(MIGRATIONS_DIR);

    for (const filePath of sqlFiles) {
      const fileName = path.relative(MIGRATIONS_DIR, filePath);

      const alreadyRan = await pool.query(
        'SELECT 1 FROM _migrations WHERE name = $1',
        [fileName]
      );

      if (!isFresh && alreadyRan.rows[0]) {
        console.log(`���?- Skipped (already ran): ${fileName}`);
        continue;
      }

      const sql = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');

      console.log(`���-���,? Running: ${fileName}`);
      await pool.query(sql);

      await pool.query(`
        INSERT INTO _migrations(name) VALUES($1)
        ON CONFLICT (name) DO UPDATE SET executed_at = NOW()
      `, [fileName]);

      console.log(`���o. Done: ${fileName}`);
    }

    console.log('dYZ% All Tables Re-Created! Fresh!');
  } catch (error: any) {
    console.error('�?O Failed:', error.message);
  } finally {
    await pool.end();
  }
};

runMigrations();
