import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://vmlbpakvczkelcrnkomh.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbGJwYWt2Y3prZWxjcm5rb21oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NDY0MTksImV4cCI6MjA3NzAyMjQxOX0.18a9rlWN4HOj2EvTkeX2v7DcQ1GvN-YPwnBYedkOgh0"
);
