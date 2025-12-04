-- Create whatsapp_approvals table for tracking transaction approval status
CREATE TABLE IF NOT EXISTS whatsapp_approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id TEXT NOT NULL UNIQUE,
  phone_number TEXT NOT NULL,
  amount TEXT NOT NULL,
  recipient TEXT NOT NULL,
  approved BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined', 'timeout')),
  response_message TEXT,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for fast lookup by transaction_id
CREATE INDEX idx_whatsapp_approvals_transaction_id ON whatsapp_approvals(transaction_id);

-- Create index for fast lookup by phone_number and status
CREATE INDEX idx_whatsapp_approvals_phone_status ON whatsapp_approvals(phone_number, status);

-- Enable Row Level Security
ALTER TABLE whatsapp_approvals ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users to read their own approvals
CREATE POLICY "Users can read their own approvals" ON whatsapp_approvals
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- Create policy for service role to insert approvals
CREATE POLICY "Service role can insert approvals" ON whatsapp_approvals
  FOR INSERT
  WITH CHECK (auth.role() = 'service_role' OR auth.uid() IS NOT NULL);

-- Create policy for service role to update approvals
CREATE POLICY "Service role can update approvals" ON whatsapp_approvals
  FOR UPDATE
  USING (auth.role() = 'service_role' OR auth.uid() IS NOT NULL);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_whatsapp_approvals_updated_at
  BEFORE UPDATE ON whatsapp_approvals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();