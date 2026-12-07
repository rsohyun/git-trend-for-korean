const test = require("node:test");
const assert = require("node:assert");
const { check } = require("../api/feedback");

test("의견 입력 검사", () => {
  assert.equal(check({ message: "좋아요" }), null);
  assert.equal(check({ message: "좋아요", email: "a@b.co" }), null);
  assert.ok(check({ message: "  " }));
  assert.ok(check({ message: "x".repeat(2001) }));
  assert.ok(check({ message: "hi", email: "a@b.co\nBcc: x@y.z" }));
  assert.ok(check({ message: "hi", email: "nope" }));
  assert.ok(check({}));
});
