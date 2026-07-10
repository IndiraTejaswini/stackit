// utils/mentionParser.js
// Extracts unique @username mentions out of raw rich-text HTML content.

// Matches @ followed by word chars/underscore/dot/hyphen, stopping at
// whitespace, HTML tags, or punctuation that isn't part of a username.
const MENTION_REGEX = /@([a-zA-Z0-9_.-]{3,30})/g;

/**
 * @param {string} htmlContent - raw HTML from the rich text editor
 * @returns {string[]} unique lowercase usernames mentioned, e.g. ['john']
 */
function extractMentions(htmlContent = '') {
  if (!htmlContent) return [];

  const matches = [...htmlContent.matchAll(MENTION_REGEX)];
  const usernames = matches.map((m) => m[1].toLowerCase());

  // de-duplicate
  return [...new Set(usernames)];
}

module.exports = { extractMentions };