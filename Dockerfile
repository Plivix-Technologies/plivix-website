# plivix-tech.com on our own server. NEXT_PUBLIC_* values are baked into the pages, so they are build arguments;
# the secret ones (service role key, OpenAI, admin secret) are only given to the running container.
FROM node:22-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .
ARG NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY NEXT_PUBLIC_GA_ID NEXT_PUBLIC_GSC_VERIFICATION \
    NEXT_PUBLIC_EMAILJS_SERVICE_ID NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER NEXT_PUBLIC_EMAILJS_TEMPLATE_SENDER \
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
# Google Fonts now and then answers with an address Next can't read and the build fails; a second try works
RUN npm run build || (sleep 10 && npm run build) || (sleep 30 && npm run build)

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
