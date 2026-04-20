# Estágio 1: Build Angular
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

# Estágio 2: Serve Nginx e Node (JSON Server)
FROM nginx:alpine
# Copiando bundle para pasta HTML do Nginx
COPY --from=build /app/dist/kanban-pge/browser /usr/share/nginx/html

# Expor porta padrāo do Nginx
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
