# Genesys Cloud GDPR Request Tool

A lightweight Genesys Cloud Client App (OAuth Implicit Grant) for managing GDPR data subject requests:

- **Search Data Subjects** (`/api/v2/gdpr/subjects`) by phone, email, name, address, social handles, or external ID.
- **Create GDPR Requests** (`/api/v2/gdpr/requests`):
  - **Access / Export** (`GDPR_EXPORT`, Art. 15)
  - **Update / Rectification** (`GDPR_UPDATE`, Art. 16) with replacement terms
  - **Delete / Erasure** (`GDPR_DELETE`, Art. 17) with explicit confirmation prompt
- **Request History & Lookup**: filter by type/status, paginate, refresh status, and inspect raw JSON details.
- **Localization**: English (`en`) and Italian (`it`) via `gcLangTag` / `language` query parameter or browser locale.

## Configuration

1. Host `GDPRTool.html`, `GDPRTool.js`, and `style.css` over HTTPS.
2. Create an **OAuth Implicit Grant** client in Genesys Cloud with:
   - Authorized redirect URI pointing to your hosted `GDPRTool.html`
   - Required GDPR & External Contacts scopes.
3. Configure the Client App integration in Genesys Cloud pointing to `GDPRTool.html?pcEnvironment={{pcEnvironment}}&gcLangTag={{gcLangTag}}` (optionally `&clientId=<your-oauth-client-id>`).
