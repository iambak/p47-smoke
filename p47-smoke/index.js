#!/usr/bin/env node

const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "It does not matter how slowly you go as long as you do not stop. – Confucius",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. – Winston Churchill",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "Don't watch the clock; do what it does. Keep going. – Sam Levenson"
];

const randomIndex = Math.floor(Math.random() * quotes.length);
console.log("\n💡 " + quotes[randomIndex] + "\n");
