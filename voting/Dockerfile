FROM maven:3.8.5-openjdk-17-slim AS build
WORKDIR /app
COPY . .
RUN mvn clean package
FROM openjdk:26-ea-3-jdk-slim-bookworm
WORKDIR /app
COPY --from=build /app/target/ /app/target
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]