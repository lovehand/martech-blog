import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync("src/pages/tools/schema-markup-generator.astro", "utf8");
const script = source.slice(source.indexOf("  function build() {"), source.indexOf('  typeSelect.addEventListener("change", renderFields);'));
assert.ok(script.startsWith("  function build() {"));

function generateProduct(fields: Record<string, string>) {
  const context = {
    schemaTypes: [{ value: "Product" }],
    typeSelect: { value: "Product" },
    form: {},
    status: { textContent: "" },
    FormData: class {
      get(name: string) {
        return fields[name] ?? null;
      }
    }
  };
  const result = runInNewContext(`${script}\nbuild();`, context);
  return { result, status: context.status.textContent };
}

test("product schema does not invent a missing price or currency", () => {
  for (const fields of [{ name: "Widget", price: "49.99" }, { name: "Widget", priceCurrency: "EUR" }]) {
    const { result, status } = generateProduct(fields);
    assert.equal(result, null);
    assert.match(status, /Enter both a price and currency/);
  }
});

test("product schema keeps supplied offer values and omits an unspecified offer", () => {
  const priced = generateProduct({ name: "Widget", price: "0", priceCurrency: "EUR" });
  assert.equal(priced.result.offers.price, "0");
  assert.equal(priced.result.offers.priceCurrency, "EUR");
  assert.equal(priced.status, "");
  const unpriced = generateProduct({ name: "Widget" });
  assert.equal(unpriced.result.offers, undefined);
});

test("an incomplete offer hides previous output and displays an error", () => {
  const fullScript = source.slice(
    source.indexOf('<script define:vars={{ schemaTypes }}>') + '<script define:vars={{ schemaTypes }}>'.length,
    source.indexOf("</script>", source.indexOf('<script define:vars={{ schemaTypes }}>'))
  );
  const fields: Record<string, string> = { name: "Widget", price: "49.99", priceCurrency: "USD" };
  const output = { hidden: true };
  const status = { textContent: "" };
  const code = { value: "" };
  let submit = () => { throw new Error("Submit handler not registered"); };
  const elements: Record<string, object> = {
    "#schema-type": { value: "Product", addEventListener() {} },
    "#schema-fields": { innerHTML: "" },
    "#schema-form": {
      addEventListener(event: string, handler: (event: { preventDefault(): void }) => void) {
        if (event === "submit") submit = () => handler({ preventDefault() {} });
      }
    },
    "#schema-output": output,
    "#schema-code": code,
    "#schema-status": status,
    "#schema-copy": { addEventListener() {} }
  };
  runInNewContext(fullScript, {
    schemaTypes: [{ value: "Product", fields: [] }],
    document: { querySelector: (selector: string) => elements[selector] },
    FormData: class {
      get(name: string) {
        return fields[name] ?? null;
      }
    }
  });
  submit();
  assert.equal(output.hidden, false);
  assert.equal(JSON.parse(code.value).offers.price, "49.99");
  delete fields.price;
  submit();
  assert.equal(output.hidden, true);
  assert.match(status.textContent, /Enter both a price and currency/);
});
