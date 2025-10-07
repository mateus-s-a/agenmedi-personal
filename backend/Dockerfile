# Imagem base
FROM node:22.20

# Diretório de trabalho dentro do container
WORKDIR /usr/src/agenmedi/backend

# Copiar package.json e package-lock.json primeiro
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o restante do código
COPY . .

RUN npx prisma generate
# Build do projeto (gera a pasta dist/)
RUN npm run build

# Expor a porta da aplicação
EXPOSE 3333

# Rodar migrations e iniciar em modo produção
CMD npx prisma migrate deploy && npm run start:prod
