"""Unit tests for the simple calculator."""

import unittest

from calculator import add, calculate, divide, format_result, multiply, subtract


class TestCalculator(unittest.TestCase):
    def test_basic_operations(self) -> None:
        self.assertEqual(add(2, 3), 5)
        self.assertEqual(subtract(10, 4), 6)
        self.assertEqual(multiply(3, 7), 21)
        self.assertEqual(divide(15, 3), 5)

    def test_calculate_dispatch(self) -> None:
        self.assertEqual(calculate(4, "+", 5), 9)
        self.assertEqual(calculate(9, "-", 2), 7)
        self.assertEqual(calculate(6, "*", 4), 24)
        self.assertAlmostEqual(calculate(7, "/", 2), 3.5)

    def test_divide_by_zero(self) -> None:
        with self.assertRaises(ZeroDivisionError):
            divide(10, 0)
        with self.assertRaises(ZeroDivisionError):
            calculate(10, "/", 0)

    def test_unsupported_operator(self) -> None:
        with self.assertRaises(ValueError):
            calculate(2, "%", 3)

    def test_format_result(self) -> None:
        self.assertEqual(format_result(8.0), "8")
        self.assertEqual(format_result(3.5), "3.5")


if __name__ == "__main__":
    unittest.main()
