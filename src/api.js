export async function apiCall(params) {
  const formData = new URLSearchParams();
  for (let key in params) formData.append(key, params[key]);

  const res = await fetch(
    "https://script.google.com/macros/s/AKfycbyS6ZDiK0xsYRa92MA3_xJ87w3ALprSCEugSOztbGcNIknZdEif_s-JcjwB8qHBBowZ7A/exec",
    { method: "POST", body: formData }
  );

  return res.json();
}