FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_AUTH_API_URL=http://localhost:8081/api/v1
ARG VITE_SERVICIOS_API_URL=http://localhost:8082/api/v1
ARG VITE_PEDIDOS_API_URL=http://localhost:8083/api/v1
ENV VITE_AUTH_API_URL=$VITE_AUTH_API_URL
ENV VITE_SERVICIOS_API_URL=$VITE_SERVICIOS_API_URL
ENV VITE_PEDIDOS_API_URL=$VITE_PEDIDOS_API_URL
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
