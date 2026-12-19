# Vormelivo Studio
Create. Grow. Repeat.

A proposed B2B content-pack storefront. This is a local MVP, not a deployed service or source of actual revenue. Python 3.10+; standard library only.

## Products
- Starter: €19, 7 social media drafts.
- Growth: €29, 14 drafts and publishing calendar.
- Pro: €59, 30 drafts and campaign ideas.

## Run locally
`python studio.py`, then visit http://127.0.0.1:8080. Submit a brief and simulate checkout. Refresh the private order page and download the CSV. No card details or real money in demo mode. `python studio.py report` displays order counts. `python -m unittest -v` runs local tests.

## Agent roles and limitations
Sales validates orders. Finance verifies payment. Market derives positioning from the customer brief; Marketing prepares a content calendar (not customer acquisition). Production uses an optional OpenAI API call or offline templates. QA checks format/count and, in live mode, requests AI review. Delivery releases the private CSV; Support provides status and contact details, not a conversational helpdesk. A running server is required. Failed jobs need manual review. There is no autonomous prospecting, email, ads, social posting, refund, tax accounting or bank payout management.

## Before launch
Do not expose demo mode publicly or consider this production-ready. Configure merchant verification, VAT, seller identity, privacy, terms, cancellation/refunds, retention and deletion, support, receipts and delivery emails. Add TLS, production HTTP stack, rate limits, database permissions, backups, monitoring and reliable retries. Single worker only until concurrency locking is implemented. Test payment in sandbox before accepting real payments; supplied live mode requires live keys and is untested. Never commit secrets. Set API budget and verify model availability. AI output may be inaccurate.

Environment variables: STUDIO_MODE=live; BASE_URL; STUDIO_DB; OPENAI_API_KEY; OPENAI_MODEL; STRIPE_SECRET_KEY; STRIPE_WEBHOOK_SECRET; SELLER_IDENTITY; SUPPORT_EMAIL; TERMS_URL; PRIVACY_URL; BIND_HOST; PORT. Stripe webhook /stripe/webhook; events checkout.session.completed and checkout.session.async_payment_succeeded. Prices illustrative; VAT not calculated. Separate demo and live databases.

## Demand validation
Start with Dutch salons or cafes, a sample pack and consent-based acquisition. No unsolicited bulk outreach or ad spend authorized. Two €29 orders per day = €58 gross before costs and taxes, not guaranteed profit.
