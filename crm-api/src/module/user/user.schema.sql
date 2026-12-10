CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    workspace_id UUID,
    fullname VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    refresh_token VARCHAR(255),
    refresh_token_expires_at TIMESTAMPTZ,
    role VARCHAR(50) NOT NULL DEFAULT 'sales_executive'
    CHECK (role IN ('owner', 'admin', 'sales_manager', 'team_lead', 'sales_executive', 'support')),
    status VARCHAR(50) NOT NULL DEFAULT 'Active'
    CHECK (status IN ('Active', 'Inactive')),
    created_by INTEGER NULL REFERENCES users(id),
    updated_by INTEGER NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE users ALTER COLUMN workspace_id DROP NOT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_by INTEGER NULL REFERENCES users(id);
ALTER TABLE users ADD COLUMN IF NOT EXISTS updated_by INTEGER NULL REFERENCES users(id);
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE users ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();