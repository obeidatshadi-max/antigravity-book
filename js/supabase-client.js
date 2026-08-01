const { createClient } = window.supabase;
window.db = createClient(
  'https://noxicqrtxztsponenpqo.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5veGljcXJ0eHp0c3BvbmVucHFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2MTU3MTEsImV4cCI6MjA5NTE5MTcxMX0.RhD0ilQqboTcus70J3J_EZWYsy00LFUNULLZecM36xU'
);
