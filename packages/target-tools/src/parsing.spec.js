import { parseDomainPsl } from "./parsing";

describe("parseDomainPsl", () => {
  it.each([
    ["example.com", ""],
    ["www.example.com", ""],
    ["www.shop.example.com", "shop"],
    ["shop.example.com", "shop"],
    ["www2.example.com", "www2"],
    ["wwwshop.example.com", "wwwshop"],
    ["www2.shop.example.com", "www2.shop"]
  ])("only removes a complete leading www label from %s", (host, subdomain) => {
    expect(parseDomainPsl(host)).toEqual({
      domain: "example.com",
      topLevelDomain: "com",
      subdomain
    });
  });
});
