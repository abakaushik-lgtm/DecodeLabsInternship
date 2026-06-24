# Prompt Engineering JSON Extractor

## Overview

This project is a simple web-based tool designed to extract structured data (specifically a person's name, the product they purchased, and the price) from unstructured text. It serves as a demonstration for prompt engineering techniques like zero-shot and few-shot data extraction.

## Features

- **Simple Interface:** An easy-to-use textarea to input unstructured text.
- **Data Extraction:** Extracts `name`, `product`, and `price` from the given text.
- **JSON Output:** Displays the extracted information in a clean, formatted JSON structure.

## How It Works

1. Open `index.html` in any modern web browser.
2. Paste or type some unstructured text containing a person's name, a product name (like iPhone, MacBook, etc.), and a price (e.g., "$999").
   * Example: `John Smith bought an iPhone for $999`
3. Click the **Extract JSON** button.
4. The application will process the text and display the extracted fields in JSON format below the button.

## Files

- `index.html`: Contains the layout, styling (CSS), and structure of the application.
- `script.js`: Contains the extraction logic. Currently, it demonstrates extraction using Regular Expressions (Regex) and includes a prompt template showcasing how one might format an LLM request for few-shot extraction.

## Usage

No installation is required. Simply open the `index.html` file in your browser to start using the tool.
