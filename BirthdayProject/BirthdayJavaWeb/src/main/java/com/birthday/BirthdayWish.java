package com.birthday;

public class BirthdayWish {
    private final String title;
    private final String message;

    public BirthdayWish(String title, String message) {
        this.title = title;
        this.message = message;
    }

    public String getTitle() {
        return title;
    }

    public String getMessage() {
        return message;
    }
}
