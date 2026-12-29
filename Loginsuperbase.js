import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://vuocminmruluvelcgahx.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_tDZS_53dcv17W9-u_t2pEQ_bDtxkQMc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
