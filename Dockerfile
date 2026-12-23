FROM ubuntu:24.04
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends curl ca-certificates xz-utils unzip zip procps libfontconfig1 libfreetype6 libgomp1 fonts-noto-cjk fonts-nanum >/dev/null
RUN curl -sfL https://nodejs.org/dist/v24.24.0/node-v24.24.0-linux-x64.tar.xz | tar xJ -C /usr/local --strip-components=1
RUN mkdir -p /opt/rhwp /opt/llama && curl -sfL https://github.com/edwardkim/rhwp/releases/download/v0.9.1/rhwp-v0.9.1-linux-x86_64.tar.gz | tar xz -C /opt/rhwp \
 && curl -sfL https://github.com/ggml-org/llama.cpp/releases/download/b13642/llama-b13642-bin-ubuntu-x64.tar.gz | tar xz -C /opt/llama --strip-components=1
RUN npm i -g --ignore-scripts --silent @earendil-works/pi-coding-agent@1.11.0
WORKDIR /work
