import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'https://mqcttfkqoeqwvjlqxykp.supabase.co';
const supabaseKey = 'sb_publishable_nIZTg2Hbk2E1hN8TIH3cFw_ZT6vC3Kc';

export const supabase = createClient(supabaseUrl, supabaseKey);