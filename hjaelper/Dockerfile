FROM python:3.12-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssh-client \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --create-home --uid 10001 hjaelper

WORKDIR /app
COPY tjek.py ai.py reparation.py server.py /app/

USER hjaelper
ENV HJAELPER_CONFIG=/config/config.json
ENV HJAELPER_PORT=8575
EXPOSE 8575

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD ["python3", "-c", "import os,urllib.request; urllib.request.urlopen('http://127.0.0.1:' + os.environ.get('HJAELPER_PORT','8575') + '/api/sundhed', timeout=2)"]

CMD ["python3", "/app/server.py"]
