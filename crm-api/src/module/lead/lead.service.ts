import pool from "../../config/db.config";
import { BadRequestError, NotFoundError } from "../../utils/error";
import * as customerService from "../customer/customer.service";
import { AssignLeadInput, CreateLeadInput, LeadRecord } from "./lead.interface";

export const createLead = async (data: CreateLeadInput) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    let customer = await customerService.findByPhone(data.phone, client);
    if (!customer) {
      customer = await customerService.create(
        {
          name: data.name,
          phone: data.phone,
          email: data.email ?? null,
          company: data.company ?? null,
          address: data.address ?? null,
          created_by: data.created_by,
        },
        client
      );
    }

    const leadResult = await client.query(
      `INSERT INTO leads (customer_id, interest, budget, source, type, status, notes, assigned_to, assigned_by, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        customer.id,
        data.interest ?? null,
        data.budget ?? null,
        data.source ?? "MANUAL",
        data.type ?? "WARM",
        "NEW",
        data.notes ?? null,
        null,
        null,
        data.created_by,
      ]
    );

    if (!leadResult.rows[0]) {
      throw new BadRequestError("Lead not created, please try again.");
    }

    await client.query("COMMIT");

    return {
      lead: leadResult.rows[0] as LeadRecord,
      customer,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const assignLead = async (data: AssignLeadInput) => {
  const result = await pool.query(
    `UPDATE leads
     SET assigned_to = $1,
         assigned_at = NOW(),
         assigned_by = $2,
         status = 'ASSIGNED'
     WHERE id = $3
     RETURNING *`,
    [data.assigned_to, data.assigned_by, data.leadId]
  );

  if (!result.rows[0]) {
    throw new NotFoundError("Lead not found, please try again.");
  }

  return result.rows[0] as LeadRecord;
};
