# --- STAGE 1: BUILDER ---
FROM node:22-alpine AS builder

# Define o diretório de trabalho
WORKDIR /app

ARG VITE_BACKEND_URL

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do código
COPY . .

ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

# Executa o build do React (assumindo que o script é 'build' e o output é 'dist')
# Ajuste 'dist' se o seu build for para outra pasta (ex: 'build')
RUN npm run build

# --- STAGE 2: PRODUCTION RUNTIME (NGINX) ---
FROM nginx:stable-alpine AS production

# Copia a configuração customizada do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia os arquivos estáticos compilados da stage 'builder' para o diretório de serviço do Nginx
# Ajuste 'dist' se o seu build for para outra pasta (ex: 'build')
COPY --from=builder /app/dist /usr/share/nginx/html

# Expõe a porta 80 (porta padrão do Nginx)
EXPOSE 80

# Comando padrão do Nginx para iniciar
CMD ["nginx", "-g", "daemon off;"]
