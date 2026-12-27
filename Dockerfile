FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY index.html *.css *.js ./
COPY downloads ./downloads
COPY assets ./assets
COPY originals ./originals
COPY listen ./listen
COPY content ./content
EXPOSE 80
