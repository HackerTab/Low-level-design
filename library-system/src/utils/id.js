// src/utils/id.js
import { randomUUID } from "node:crypto";

export function createId(prefix = "item") {
  return `${prefix}_${randomUUID().slice(0, 8)}`;
}

export function assertNonEmptyString(value, fieldName) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${fieldName} must be a non-empty string`);
  }
}