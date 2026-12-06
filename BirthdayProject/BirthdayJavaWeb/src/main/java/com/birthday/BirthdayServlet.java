package com.birthday;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

@WebServlet("/api/birthday")
public class BirthdayServlet extends HttpServlet {
    private final BirthdayService birthdayService = new BirthdayService();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");

        List<BirthdayWish> wishes = birthdayService.getBirthdayWishes();

        try (PrintWriter out = response.getWriter()) {
            out.print("{\"wishes\":[");
            for (int i = 0; i < wishes.size(); i++) {
                BirthdayWish wish = wishes.get(i);
                if (i > 0) out.print(",");
                out.print("{");
                out.print("\"title\":\"" + escapeJson(wish.getTitle()) + "\",");
                out.print("\"message\":\"" + escapeJson(wish.getMessage()) + "\"");
                out.print("}");
            }
            out.print("]}");
        }
    }

    private String escapeJson(String value) {
        return value.replace("\\", "\\\\")
                    .replace("\"", "\\\"")
                    .replace("\n", "\\n")
                    .replace("\r", "\\r");
    }
}
