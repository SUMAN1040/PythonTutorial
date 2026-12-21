"""Simple Love Calculator."""

def calculate_love(name1: str, name2: str) -> int:
    """Return a deterministic compatibility percentage (0-100) for two names."""
    first, second = sorted([name1.strip().lower(), name2.strip().lower()])
    combined = f"{first}{second}"

    true_score = sum(combined.count(ch) for ch in "true")
    love_score = sum(combined.count(ch) for ch in "love")
    score = int(f"{true_score % 10}{love_score % 10}")

    if score == 0:
        score = sum(ord(ch) for ch in combined) % 101
    return min(score, 100)


def get_message(score: int) -> str:
    """Return a fun compatibility message for the given score."""
    if score >= 85:
        return "Perfect match! You go together like coffee and mornings."
    if score >= 60:
        return "Great chemistry! There is a strong spark here."
    if score >= 35:
        return "Pretty good! Worth getting to know each other better."
    return "Opposites attract—it might just take a little extra effort!"


def main() -> None:
    """Run the interactive Love Calculator."""
    print("=== Love Calculator ===")
    name1 = input("Enter the first name: ").strip()
    name2 = input("Enter the second name: ").strip()

    if not name1 or not name2:
        print("Please enter both names!")
        return

    score = calculate_love(name1, name2)
    print(f"\n{name1} + {name2} = {score}% Love!")
    print(get_message(score))


if __name__ == "__main__":
    main()