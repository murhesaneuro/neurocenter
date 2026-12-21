// Remplissez UNIQUEMENT avec l'URL du projet et la clé publique anon/publishable.
// JAMAIS la clé service_role ici.
window.SUPABASE_URL="https://VOTRE-PROJET.supabase.co";
window.SUPABASE_ANON_KEY="VOTRE_CLE_PUBLIQUE_ANON";
window.sb=(window.supabase&&!SUPABASE_URL.includes('VOTRE'))?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:false}}):null;
