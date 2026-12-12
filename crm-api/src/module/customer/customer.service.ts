import pool from "../../config/db.config";
import { PoolClient } from "pg";
import { CreateCustomerInput, CustomerRecord } from "./customer.interface";
import { BadRequestError } from "../../utils/error";

type DbClient = PoolClient | typeof pool;

const getExecutor = (client?: PoolClient): DbClient => client ?? pool;

export const findByPhone = async (phone: string, client?: PoolClient): Promise<CustomerRecord | null> => {
  const db = getExecutor(client);
  const result = await db.query(`SELECT * FROM customers WHERE phone = $1`, [phone]);
  return (result.rows[0] as CustomerRecord | undefined) ?? null;
};

export const create = async (data: CreateCustomerInput, client?: PoolClient): Promise<CustomerRecord> => {
  const db = getExecutor(client);
  const result = await db.query(
    `INSERT INTO customers (name, phone, email, company, address, created_by)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      data.name,
      data.phone,
      data.email ?? null,
      data.company ?? null,
      data.address ?? null,
      data.created_by ?? null,
    ]
  );

  if (!result.rows[0]) {
    throw new BadRequestError("Customer not created, please try again.");
  }

  return result.rows[0] as CustomerRecord;
};
