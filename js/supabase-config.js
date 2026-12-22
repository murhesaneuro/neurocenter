// Remplissez UNIQUEMENT avec l'URL du projet et la clé publique anon/publishable.
// JAMAIS la clé service_role ici.
window.SUPABASE_URL="https://qqdilctgceretxwqmdgg.supabase.co";
window.SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxZGlsY3RnY2VyZXR4d3FtZGdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MzMwNDIsImV4cCI6MjExMzUwOTA0Mn0.eSCz5FAtVLSK5gXcw-LX4vw0w-IrsHIy3CEfj1tUxiE";
window.sb=(window.supabase&&!SUPABASE_URL.includes('VOTRE'))?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:false}}):null;
