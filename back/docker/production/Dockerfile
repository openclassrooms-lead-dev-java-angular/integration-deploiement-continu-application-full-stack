# ==================================================
# BACKEND BUILD
# ==================================================
FROM gradle:jdk17 AS build

WORKDIR /src

RUN chown gradle:gradle /src

# Copy of the backend project
COPY --chown=gradle:gradle . ./

RUN sed -i 's/\r$//' ./gradlew

# Compiling and generating the JAR
RUN chmod +x ./gradlew \
    && ./gradlew clean bootJar --no-daemon


# ==================================================
# BACKEND RUNTIME
# ==================================================
FROM eclipse-temurin:17-jre-jammy

WORKDIR /app

RUN mkdir -p /app/logs \
    && chown 1001:1001 /app/logs

# Compiled JAR copy
COPY --from=build --chown=10001:10001 \
    /src/build/libs/microcrm.jar \
    /app/app.jar

# Execution without root privileges
USER 1001:1001

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]