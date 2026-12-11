# ==================================================
# BACKEND DEVELOPMENT
# ==================================================
FROM gradle:jdk17

WORKDIR /src

# Run as non-root user
USER gradle

# Gradle files copy for prepare dependencies
COPY --chown=gradle:gradle gradlew ./
COPY --chown=gradle:gradle gradle ./gradle
COPY --chown=gradle:gradle build.gradle ./
COPY --chown=gradle:gradle settings.gradle ./

# Normalize line endings and grant execution permission
RUN sed -i 's/\r$//' ./gradlew \
    && chmod +x ./gradlew

# Copy application sources
COPY --chown=gradle:gradle src ./src

# Spring Boot Port
EXPOSE 8080

# Start dévelopment mode
CMD ["./gradlew", "bootRun", "--no-daemon"]