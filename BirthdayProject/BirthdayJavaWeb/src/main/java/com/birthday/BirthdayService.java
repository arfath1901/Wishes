package com.birthday;

import java.util.List;

public class BirthdayService {

    public List<BirthdayWish> getBirthdayWishes() {
        return List.of(
            new BirthdayWish(
                "Happy Birthday, My Girl! ❤️",
                "May your life be filled with happiness, laughter, love and everything your heart wishes for."
            ),
            new BirthdayWish(
                "A wish from me to you 💌",
                "Keep shining, keep dreaming, and never forget how special you are. I feel lucky to have you in my life."
            ),
            new BirthdayWish(
                "Forever yours 💕",
                "I want to keep creating beautiful memories with you, one day at a time. I love you so much, Baby."
            )
        );
    }
}
