import { access, readFile } from "node:fs/promises";

const manifestPath = new URL("../media-transcribe/cookbook.json", import.meta.url);
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(manifest.schema === "four02.cookbook.v1", "unexpected schema");
assert(manifest.cookbook.status === "design_reference", "cookbook truth state drifted");
assert(manifest.cookbook.license === "MIT", "cookbook license must match repository");
assert(manifest.implements.serviceId === "media.transcribe", "unexpected service family");
assert(manifest.runtime.network === "disabled", "reference runner must be network-disabled");
assert(manifest.policy.buyerMustHaveInputRights === true, "input rights must be required");
assert(manifest.policy.bypassAuthentication === false, "authentication bypass is forbidden");
assert(manifest.policy.bypassAccessControls === false, "access-control bypass is forbidden");
assert(manifest.policy.providerCredentialsReachBuyer === false, "credentials cannot reach buyers");

for (const fixturePath of manifest.evidence.fixturePaths) {
  await access(new URL(`../media-transcribe/${fixturePath}`, import.meta.url));
}

console.log("Four02 Cookbook design-reference checks passed.");
