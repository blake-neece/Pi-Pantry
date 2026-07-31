## Recipe Image Policy

Pi Pantry must handle recipe images according to the following priority order:

1. Use an image uploaded directly by the user.
2. For recipes imported from a URL, extract the recipe image from structured recipe data, preferably Schema.org JSON-LD. If unavailable, check supported Open Graph metadata such as `og:image`.
3. If no valid image is available, display a category-based Pi Pantry placeholder.
4. Never display a broken image icon or an empty image container.

Codex must not automatically search Google Images, Bing Images, social media, or unrelated websites for replacement images.

Codex must not download, copy, or bundle copyrighted food photography without clear permission or a compatible license.

External images may only be used for demonstration or seed data when they come from an explicitly approved source with a license that permits the intended use. Record the source URL, creator when available, license, and attribution requirements.

Remote images imported from recipe websites must be treated as untrusted input. The implementation must:

* Validate the URL scheme.
* Permit only HTTP and HTTPS.
* Apply SSRF protections.
* Reject localhost, loopback, private-network, link-local, and internal addresses.
* Enforce download size and timeout limits.
* Verify the response content type.
* Decode and validate the file as an actual image.
* Reject unsupported or malformed files.
* Re-encode accepted images into an application-controlled format.
* Remove unnecessary metadata.
* Generate optimized thumbnail and display-sized versions.
* Store images using generated filenames rather than user-controlled filenames.
* Never render untrusted HTML supplied by an image source.

Do not hotlink remote recipe images permanently. When legally and technically appropriate, import and store an application-controlled copy. Preserve the original source URL and provenance information in the recipe record.

Supported initial upload formats should include JPEG, PNG, and WebP. Convert stored display images to WebP where practical.

Create at least:

* A small thumbnail for recipe cards.
* A medium image for recipe detail pages.

The frontend must use lazy loading, fixed image aspect ratios, and `object-fit: cover` to prevent layout shifting.

When no image exists, generate a visually consistent placeholder using:

* The recipe category.
* A category icon.
* A soft green or neutral background.
* The Fresh & Natural design system defined in `docs/design/UI_UX_GUIDE.md`.

Example categories include:

* Pasta
* Chicken
* Beef
* Seafood
* Salad
* Soup
* Breakfast
* Dessert
* Baking
* Vegetarian
* General

Every implementation affecting recipe imagery must follow this policy and the UI/UX Guide. Do not introduce automated Internet image searching unless a future approved work order explicitly requires it.
