# Stage 1: Build Vite app
FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve the static build with Apache HTTP Server
FROM httpd:2.4-alpine

COPY --from=builder /app/dist/ /usr/local/apache2/htdocs/
COPY apache-portfolio.conf /usr/local/apache2/conf/extra/portfolio.conf

RUN sed -i 's/^Listen 80$/Listen 8080/' /usr/local/apache2/conf/httpd.conf \
    && printf '\nInclude conf/extra/portfolio.conf\n' >> /usr/local/apache2/conf/httpd.conf \
    && chown -R www-data:www-data /usr/local/apache2/logs

USER www-data
EXPOSE 8080

CMD ["httpd-foreground"]
