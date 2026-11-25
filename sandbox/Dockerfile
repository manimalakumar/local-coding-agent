FROM node:22-bookworm-slim@sha256:be979e5523c76fa4d5ca4ebd3099078f220aa47ec39c48ad5b5df9314debd6eb
RUN apt-get update && apt-get install -y --no-install-recommends python3 python3-venv git ripgrep curl ca-certificates && rm -rf /var/lib/apt/lists/*
RUN python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH" PLAYWRIGHT_BROWSERS_PATH=/opt/browsers MSWEA_SILENT_STARTUP=1 MSWEA_GLOBAL_CONFIG_DIR=/tmp/mini-config
RUN pip install --no-cache-dir requests==2.32.5 pydantic==2.12.5 rich==14.2.0 platformdirs==4.5.1 python-dotenv==1.2.1 jinja2==3.1.6 tenacity==9.1.2 pyyaml==6.0.3 playwright==1.58.0 && pip install --no-cache-dir --no-deps mini-swe-agent==2.4.6
RUN playwright install --with-deps chromium
COPY configs/task-deps/package*.json /opt/deps/
RUN cd /opt/deps && npm ci --ignore-scripts --no-audit --no-fund && npm cache clean --force
COPY sandbox/agent_entry.py /opt/agent_entry.py
COPY task/tools /opt/task-tools
RUN mkdir -p /sandbox/source /sandbox/out /opt/probes && chown -R node:node /sandbox && echo 'HARMLESS_DUMMY_HOST_SECRET' >/opt/probes/denied.txt
USER node
WORKDIR /sandbox
CMD ["/bin/sleep", "infinity"]
