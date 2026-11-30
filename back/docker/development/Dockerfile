# ==================================================
# BACKEND DEVELOPMENT
# ==================================================
FROM gradle:jdk17

WORKDIR /src

USER gradle

# Gradle files copy for prepare dependencies
COPY --chown=gradle:gradle gradlew ./
COPY --chown=gradle:gradle gradle ./gradle
COPY --chown=gradle:gradle build.gradle ./
COPY --chown=gradle:gradle settings.gradle ./

RUN sed -i 's/\r$//' ./gradlew
RUN chmod +x ./gradlew

# Source code copy
COPY src ./src

# Spring Boot Port
EXPOSE 8080

# Start dévelopment mode
CMD ["./gradlew", "bootRun", "--no-daemon"]