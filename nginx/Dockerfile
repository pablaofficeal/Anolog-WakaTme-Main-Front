FROM nginx:stable-alpine

RUN mkdir -p /var/log/nginx-docs \
    && chown -R nginx:nginx /var/log/nginx-docs

COPY configs/test.conf /etc/nginx/conf.d/test.conf
COPY nginx.conf /etc/nginx/nginx.conf