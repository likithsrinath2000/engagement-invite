FROM scratch
COPY --chown=65532:65532 bin/invitation-server /invitation-server
COPY --chown=65532:65532 public /public
USER 65532:65532
ENV PORT=8080
EXPOSE 8080
ENTRYPOINT ["/invitation-server"]
