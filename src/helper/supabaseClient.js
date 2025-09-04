import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ohjbkujgjwnsikvxjjod.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9oamJrdWpnanduc2lrdnhqam9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MTgyMDksImV4cCI6MjA3MjI5NDIwOX0.EBsURF6koOA_7ETrvvduQwPngX6Kd4L-s_kKyiMLDMo";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;