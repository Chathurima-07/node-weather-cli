#!/usr/bin/env node
'use strict';

const city = process.argv.slice(2).join(' ').trim();

if (!city) {
  console.error('Usage: node index.js <city name>');
  process.exit(1);
}

async function fetchWttr(city) {
  const query = encodeURIComponent(city);
  const url = `https://wttr.in/${query}?format=j1`;

  // Ensure fetch exists
  let fetchFn = global.fetch;
  if (!fetchFn) {
    const mod = await import('node-fetch');
    fetchFn = mod.default;
  }

  const res = await fetchFn(url);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  return res.json();
}

function parseWttrResponse(data) {
  const current = data.current_condition[0];
  return {
    tempC: current.temp_C,
    description: current.weatherDesc[0].value
  };
}

(async () => {
  try {
    const data = await fetchWttr(city);
    const weather = parseWttrResponse(data);

    console.log(
      `Weather in ${city}: ${weather.tempC}°C, ${weather.description}`
    );
  } catch (err) {
    console.error('Error:', err.message);
  }
})();
