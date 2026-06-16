import { encodeParamValue, formatEmployeeRange } from "@/lib/encoding";

describe("encodeParamValue", () => {
  it("encodes spaces as %20", () => {
    expect(encodeParamValue("Research scientist")).toBe("Research%20scientist");
  });

  it("encodes & as %26", () => {
    expect(encodeParamValue("R&D")).toBe("R%26D");
  });

  it("encodes parentheses", () => {
    expect(encodeParamValue("VP (Sales)")).toBe("VP%20%28Sales%29");
  });

  it("encodes complex string with & and parentheses", () => {
    expect(encodeParamValue("Research and Development (R&D)")).toBe(
      "Research%20and%20Development%20%28R%26D%29"
    );
  });

  it("encodes + as %2B", () => {
    expect(encodeParamValue("C++")).toBe("C%2B%2B");
  });

  it("encodes comma as %2C", () => {
    expect(encodeParamValue("101,200")).toBe("101%2C200");
  });

  it("preserves plain alphanumeric strings", () => {
    expect(encodeParamValue("CEO")).toBe("CEO");
  });

  it("encodes [none] with brackets", () => {
    expect(encodeParamValue("[none]")).toBe("%5Bnone%5D");
  });
});

describe("formatEmployeeRange", () => {
  it("encodes bounded range with comma", () => {
    expect(formatEmployeeRange("101,200")).toBe("101%2C200");
  });

  it("encodes open-ended range without comma", () => {
    expect(formatEmployeeRange("10001")).toBe("10001");
  });

  it("encodes small bounded range", () => {
    expect(formatEmployeeRange("1,10")).toBe("1%2C10");
  });

  it("encodes large bounded range", () => {
    expect(formatEmployeeRange("5001,10000")).toBe("5001%2C10000");
  });
});
