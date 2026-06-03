# Usamos la imagen oficial de Node 16
FROM node:16-alpine

# Definimos el directorio de trabajo
WORKDIR /app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código fuente del frontend
COPY . .

# Exponemos el puerto de Webpack Dev Server
EXPOSE 3000

# Comando para iniciar el entorno de desarrollo de Webpack
CMD ["npm", "start"]