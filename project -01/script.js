function extractData() {
const temperature = 0;
  console.log("Temperature:", temperature);
  const input = document.getElementById("inputText").value;

  if (input.trim() === "") {
    alert("Please enter text first");
    return;
  }
document.getElementById("output").innerText = "Processing...";

  // Gemini API Key
  const API_KEY = "AIzaSyD2yObdSyCSQ32crG-X2a2KoespL64VCds"
    const promptTemplate = `
Extract name, product and price.

Example 1:
Input:
"""
John Smith bought an iPhone for $999
"""
Output:
{"name":"John Smith","product":"iPhone","price":"$999"}

Example 2:
Input:
"""
Sarah Khan purchased a MacBook for $1200
"""
Output:
{"name":"Sarah Khan","product":"MacBook","price":"$1200"}

Now extract from:
"""
${input}
"""
`;

  console.log(promptTemplate);

  let name = "";
  let product = "";
  let price = "";

  // Name Extraction
  const nameMatch = input.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
  if (nameMatch) name = nameMatch[0];

  // Product Extraction
  const productMatch = input.match(
    /iPhone|MacBook|Laptop|Phone|Samsung|AirPods/i
  );
  if (productMatch) product = productMatch[0];

  // Price Extraction
  const priceMatch = input.match(/\$\d+/);
  if (priceMatch) price = priceMatch[0];

  const result = {
    name: name || "Not found",
    product: product || "Not found",
    price: price || "Not found"
  };

  document.getElementById("output").innerText =
    JSON.stringify(result, null, 2);

}