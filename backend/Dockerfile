# Usamos la imagen oficial de Node 14 (Alpine para que sea liviana)
FROM node:14-alpine

# Definimos el directorio de trabajo
WORKDIR /app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias de producción
RUN npm install

# Copiamos el resto del código fuente del backend
COPY . .

# Exponemos el puerto en el que corre Express
EXPOSE 3001

# Comando para iniciar la aplicación
CMD ["npm", "start"]