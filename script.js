function spinalCase(str) {
  // 1. Add a space before any uppercase letter that follows a lowercase letter or a number
  // (This separates camelCase words like "ProductLanding" into "Product Landing")
  let result = str.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

  // 2. Replace any sequence of spaces or underscores with a single hyphen
  result = result.replace(/[\s_]+/g, '-');

  // 3. Convert the entire string to lowercase
  result = result.toLowerCase();

  return result;
}