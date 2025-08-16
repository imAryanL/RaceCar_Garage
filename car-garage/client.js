import { createClient } from '@supabase/supabase-js'

const URL = 'https://eegxpcezfahlnjwhfmsi.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVlZ3hwY2V6ZmFobG5qd2hmbXNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ1MTAxMjUsImV4cCI6MjA2MDA4NjEyNX0.uuu_SbYuTYqV57R430GBCnI9LWlDnOpU_0c3ST66B8A';

export const supabase = createClient(URL, API_KEY);