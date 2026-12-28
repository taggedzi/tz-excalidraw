# Hostinger
Use a dedicated HTTPS subdomain with an empty document root. In File Manager enable hidden files and copy the contents of deployment/ including .htaccess into that root. Keep source and dependencies outside the web root. Disable script injection, analytics and optimizers.

Open the trailing-slash URL. Confirm the index response has the CSP from local/public/.htaccess, including frame-ancestors, and inspect Network for only local static GETs. Verify offline editing and exports before public use. A server ignoring .htaccess loses header protections. Use a fresh origin to avoid old service workers and shared storage.

The host sees page and asset requests. IndexedDB holds one unencrypted working scene per origin and browser profile. Concurrent tabs can overwrite it. Save important drawings to disk before clearing site data or switching devices.
