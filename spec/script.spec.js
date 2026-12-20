const {
  calculateSimpleInterest,
  calculateTotalPayableAmount,
} = require("../script");

describe("Interest Rate Calculator Tests", () => {
  it("should calculate simple interest", () => {
    const actual = calculateSimpleInterest(1000, 5, 1);
    expect(actual).toBe(50);
  });

  it("should calculate total payable amount", () => {
    const actual = calculateTotalPayableAmount(1000, 50);
    expect(actual).toBe(1050);
  });
});
