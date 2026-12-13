FROM nginx:1.27-alpine
COPY index.html game.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY models/ /usr/share/nginx/html/models/
EXPOSE 80
