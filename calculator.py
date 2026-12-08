"""A simple command-line calculator supporting basic arithmetic operations."""

from typing import Callable


def add(a: float, b: float) -> float:
    """Return the sum of a and b."""
    return a + b


def subtract(a: float, b: float) -> float:
    """Return the difference of a and b."""
    return a - b


def multiply(a: float, b: float) -> float:
    """Return the product of a and b."""
    return a * b


def divide(a: float, b: float) -> float:
    """Return the quotient of a divided by b.

    Raises:
        ZeroDivisionError: If b is zero.
    """
    if b == 0:
        raise ZeroDivisionError("Cannot divide by zero.")
    return a / b


OPERATIONS: dict[str, Callable[[float, float], float]] = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
}


def calculate(a: float, operator: str, b: float) -> float:
    """Perform the arithmetic operation specified by operator on a and b.

    Raises:
        ValueError: If operator is not supported.
        ZeroDivisionError: If dividing by zero.
    """
    operation = OPERATIONS.get(operator)
    if operation is None:
        supported = ", ".join(OPERATIONS.keys())
        raise ValueError(f"Unsupported operator '{operator}'. Choose from: {supported}")
    return operation(a, b)


def format_result(value: float) -> str:
    """Format whole-number floats without a trailing '.0'."""
    return str(int(value)) if value.is_integer() else str(value)


def parse_number(prompt: str) -> float | None:
    """Prompt the user for a number, returning None if they choose to quit."""
    while True:
        raw = input(prompt).strip()
        if raw.lower() in {"q", "quit", "exit"}:
            return None
        try:
            return float(raw)
        except ValueError:
            print("Invalid number. Please enter a numeric value (or 'q' to quit).")


def main() -> None:
    """Run the interactive calculator loop."""
    print("Simple Python Calculator")
    print("Operations: +  -  *  /")
    print("Type 'q' at any prompt to quit.\n")

    while True:
        try:
            first = parse_number("Enter first number: ")
            if first is None:
                break

            operator = input("Enter operator (+, -, *, /): ").strip()
            if operator.lower() in {"q", "quit", "exit"}:
                break
            if operator not in OPERATIONS:
                print(f"Invalid operator '{operator}'. Please use +, -, *, or /.\n")
                continue

            second = parse_number("Enter second number: ")
            if second is None:
                break

            result = calculate(first, operator, second)
            print(
                f"Result: {format_result(first)} {operator} {format_result(second)} "
                f"= {format_result(result)}\n"
            )
        except ZeroDivisionError as exc:
            print(f"Error: {exc}\n")
        except (EOFError, KeyboardInterrupt):
            print()
            break

    print("Goodbye!")


if __name__ == "__main__":
    main()
