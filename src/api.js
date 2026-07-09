const URL = "https://api.worldbank.org/v2/countries?format=json&per_page=299";

export const fetchCountries = async (signal) => {
  const response = await fetch(URL, { signal });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  const data = await response.json();
  return data[1]
    .filter((country) => country.capitalCity !== "")
    .map((country) => ({
      name: country.name,
      capital: country.capitalCity,
    }));
};
