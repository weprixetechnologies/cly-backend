function normalizeOptionalText(value) {
    if (value === undefined || value === null) return null;
    const trimmed = String(value).trim();
    return trimmed || null;
}

function normalizeCanonicalUrl(value) {
    if (!value || typeof value !== 'string') return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    const match = trimmed.match(/href=["']([^"']+)["']/i);
    return match ? match[1].trim() : trimmed;
}

function normalizeSchemaMarkup(value) {
    if (!value || typeof value !== 'string') return { valid: true, value: null };
    let trimmed = value.trim();
    if (!trimmed) return { valid: true, value: null };
    const scriptMatch = trimmed.match(/^<script[^>]*>([\s\S]*?)<\/script>$/i);
    if (scriptMatch) {
        trimmed = scriptMatch[1].trim();
    }
    try {
        JSON.parse(trimmed);
        return { valid: true, value: trimmed };
    } catch (e) {
        return {
            valid: false,
            error: 'Schema Markup must be valid JSON-LD (with or without <script type="application/ld+json"> wrapper).'
        };
    }
}

function extractSeoPayload(body, { partial = false } = {}) {
    const seoData = {};

    if (!partial || body.meta_title !== undefined) {
        seoData.meta_title = normalizeOptionalText(body.meta_title);
    }
    if (!partial || body.meta_description !== undefined) {
        seoData.meta_description = normalizeOptionalText(body.meta_description);
    }
    if (!partial || body.canonical_url !== undefined) {
        seoData.canonical_url = normalizeCanonicalUrl(body.canonical_url);
    }
    if (!partial || body.og_code !== undefined) {
        seoData.og_code = normalizeOptionalText(body.og_code);
    }
    if (!partial || body.schema_markup !== undefined) {
        const schemaCheck = normalizeSchemaMarkup(body.schema_markup);
        if (!schemaCheck.valid) {
            return { valid: false, error: schemaCheck.error };
        }
        seoData.schema_markup = schemaCheck.value;
    }

    return { valid: true, data: seoData };
}

module.exports = {
    normalizeOptionalText,
    normalizeCanonicalUrl,
    normalizeSchemaMarkup,
    extractSeoPayload
};
