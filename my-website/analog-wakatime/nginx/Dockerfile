FROM nginx:stable-alpine

RUN mkdir -p /var/log/nginx-docs \
    && chown -R nginx:nginx /var/log/nginx-docs

COPY default-docs.conf /etc/nginx/conf.d/default-docs.conf
COPY nginx.conf /etc/nginx/nginx.conf