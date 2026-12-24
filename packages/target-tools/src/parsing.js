/* eslint-disable import/prefer-default-export */
const psl = require("psl");

/**
 * @param {string} host
 * @returns {import("../../target-decisioning-engine/types/DecisioningContext").DomainContext}
 */
export function parseDomainPsl(host) {
  const result = {};

  if (!psl.isValid(host)) {
    result.subdomain = "";
    result.domain = host;
    result.topLevelDomain = "";
    return result;
  }

  const parseResult = psl.parse(host);

  result.subdomain = (parseResult.subdomain || "").replace(/^www(?:\.|$)/, "");

  result.domain = parseResult.domain;
  result.topLevelDomain = parseResult.tld;

  return result;
}
