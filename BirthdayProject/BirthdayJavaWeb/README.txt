BIRTHDAY SURPRISE - JAVA SERVLET PROJECT

Technology:
- Java 17
- Maven
- Java Servlet API 4.0 (javax.servlet)
- JSP
- Apache Tomcat 9
- HTML, CSS and browser JavaScript for the frontend effects

RUN IN INTELLIJ:
1. Extract the ZIP.
2. Open the folder containing pom.xml as a Maven project.
3. Set Project SDK to JDK 17 (or a compatible JDK).
4. Build with: mvn clean package
5. Deploy target/BirthdaySurprise.war to Apache Tomcat 9.
6. Start Tomcat and open:
   http://localhost:8080/BirthdaySurprise/

JAVA BACKEND API:
GET http://localhost:8080/BirthdaySurprise/api/birthday
Returns the birthday wishes as JSON. The frontend fetches this endpoint after the candles are blown.

ADD YOUR PHOTOS:
Put your images in:
src/main/webapp/images/

Use these exact names or update the image src values in index.jsp:
photo1.jpg
photo2.jpg
photo3.jpg
photo4.jpg
photo5.jpg

CUSTOMIZE WISHES:
Edit BirthdayService.java. Each BirthdayWish has a title and message.
Then rebuild and redeploy the WAR.

NOTE:
Tomcat 9 uses javax.servlet. Do not replace javax.servlet imports with jakarta.servlet unless you move to Tomcat 10+ and update dependencies.
The frontend animation and sound run in the browser. Java handles the server-side birthday-wishes API.
