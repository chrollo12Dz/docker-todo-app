FROM nginx:1.27-alpine

# Replace the default nginx config with ours (static files + /api proxy)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static site
COPY index.html style.css app.js /usr/share/nginx/html/

EXPOSE 80
