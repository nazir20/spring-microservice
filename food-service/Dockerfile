FROM eclipse-temurin:25-jre
WORKDIR /opt
COPY target/*.jar /opt/app.jar
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar /opt/app.jar"]