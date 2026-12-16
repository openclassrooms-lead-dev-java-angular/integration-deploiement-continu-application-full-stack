# ==================================================
# BACKEND DEVELOPMENT
# ==================================================
FROM gradle:jdk17

WORKDIR /app

RUN chown gradle:gradle /app

# Gradle files copy for prepare dependencies
COPY --chown=gradle:gradle gradlew ./
COPY --chown=gradle:gradle gradle ./gradle
COPY --chown=gradle:gradle build.gradle ./
COPY --chown=gradle:gradle settings.gradle ./

RUN sed -i 's/\r$//' ./gradlew
RUN chmod +x ./gradlew

USER gradle

# Source code copy
COPY --chown=gradle:gradle src ./src

# Spring Boot Port
EXPOSE 8080

# Start dévelopment mode
CMD ["./gradlew", "bootRun", "--no-daemon"]