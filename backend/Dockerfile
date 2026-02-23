# Nome da Primeira Etapa: builder (Para instalar e compilar dependências)
FROM node:22.20 AS builder

WORKDIR /usr/src/app

# 1. Copia arquivos de configuração de dependência primeiro para otimizar o cache
COPY package*.json ./
COPY prisma ./prisma/
COPY tsconfig.json ./
COPY tsconfig.build.json ./
COPY nest-cli.json ./

# 2. Instala dependências de produção e de desenvolvimento (necessárias para build)
RUN npm install
RUN npx prisma generate

# 3. Copia todo o código-fonte
COPY . .

# 4. Compila a aplicação NestJS para JavaScript puro (otimização de produção)
# 'npm run build' é o comando padrão gerado pelo Nest CLI
RUN npm run build


# ----------------------------------------------------------------------
FROM node:22.20-alpine AS production

# Define o diretório de trabalho da aplicação final
WORKDIR /usr/src/app

# Instala o CURL para o Healthcheck funcionar
RUN apk add --no-cache curl

# Define a porta que a aplicação irá expor
EXPOSE 3333 

# 5. Copia SÓ os arquivos necessários do stage 'builder'
# Copia o node_modules de produção (sem dependências de dev)
COPY --from=builder /usr/src/app/node_modules ./node_modules
# Copia o código compilado
COPY --from=builder /usr/src/app/dist ./dist
# Copia o schema do prisma (runtime)
COPY --from=builder /usr/src/app/prisma ./prisma
# Copia o package.json (para rodar o start)
COPY --from=builder /usr/src/app/package.json .

# 6. Comando de execução do servidor de produção (start:prod)
# O Node executa o código compilado (.js) diretamente do diretório /dist
CMD [ "npm", "run", "start:prod" ]