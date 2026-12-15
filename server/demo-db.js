import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

// PostgreSQL cục bộ riêng cho buổi học, không kết nối dịch vụ bên ngoài.
export function createDemoDatabase() {
  mkdirSync(resolve('.demo'), { recursive: true });
  const postgres = new PGlite(resolve('.demo/database'));
  const parameter = value => Array.isArray(value)
    ? '{' + value.map(item => '"' + String(item).replaceAll('\\', '\\\\').replaceAll('"', '\\"') + '"').join(',') + '}' : value;
  const execute = async (connection, query) => (await connection.query(query.text, query.values)).rows;
  const sql = (parts, ...values) => {
    const query = { text: parts.reduce((text, part, index) => text + (index ? '$' + index : '') + part, ''), values: values.map(parameter) };
    return { query, then: (success, failure) => execute(postgres, query).then(success, failure) };
  };
  sql.transaction = queries => postgres.transaction(async transaction => {
    const results = [];
    for (const statement of queries) results.push(await execute(transaction, statement.query));
    return results;
  });
  return sql;
}
