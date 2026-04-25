const assert = require("node:assert/strict");
const test = require("node:test");

const { getGatewayOrigin } = require("./openclaw-gateway.js");

test("getGatewayOrigin derives Origin header from gateway URL", () => {
  assert.equal(getGatewayOrigin("http://192.168.0.107:18789"), "http://192.168.0.107:18789");
  assert.equal(getGatewayOrigin("ws://192.168.0.107:18789"), "http://192.168.0.107:18789");
  assert.equal(getGatewayOrigin("https://example.com/foo"), "https://example.com");
  assert.equal(getGatewayOrigin("wss://example.com/foo"), "https://example.com");
  assert.equal(getGatewayOrigin("192.168.0.107:18789"), "http://192.168.0.107:18789");
});

test("getGatewayOrigin falls back safely when the gateway URL cannot be parsed", () => {
  assert.equal(getGatewayOrigin("http://[::1"), "http://localhost:18789");
});
