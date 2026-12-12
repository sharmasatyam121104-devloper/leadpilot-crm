CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  interest VARCHAR(255),
  budget VARCHAR(50),
  source VARCHAR(50) DEFAULT 'MANUAL',
  type VARCHAR(20) DEFAULT 'WARM',
  status VARCHAR(20) DEFAULT 'NEW',
  notes TEXT,
  assigned_to INTEGER REFERENCES users(id),
  assigned_at TIMESTAMP,
  assigned_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  created_by INTEGER NOT NULL REFERENCES users(id)
);
