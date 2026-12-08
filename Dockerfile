FROM node:22-alpine
WORKDIR /app
COPY website/index.html website/server.cjs website/prover-health.cjs ./
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node","server.cjs"]
