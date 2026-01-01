-- Create wellness_profiles table
CREATE TABLE wellness_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  age INTEGER,
  gender TEXT,
  height NUMERIC,
  weight NUMERIC,
  fitness_goal TEXT,
  diet_preference TEXT,
  activity_level TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create wellness_messages table
CREATE TABLE wellness_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES wellness_profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster message queries
CREATE INDEX idx_wellness_messages_profile_id ON wellness_messages(profile_id);
CREATE INDEX idx_wellness_messages_created_at ON wellness_messages(created_at);

-- Enable RLS
ALTER TABLE wellness_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wellness_messages ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required)
CREATE POLICY "Allow public read access to wellness_profiles"
  ON wellness_profiles FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to wellness_profiles"
  ON wellness_profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update access to wellness_profiles"
  ON wellness_profiles FOR UPDATE
  USING (true);

CREATE POLICY "Allow public read access to wellness_messages"
  ON wellness_messages FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to wellness_messages"
  ON wellness_messages FOR INSERT
  WITH CHECK (true);

-- Add updated_at trigger for wellness_profiles
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_wellness_profiles_updated_at
  BEFORE UPDATE ON wellness_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();