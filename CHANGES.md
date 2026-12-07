# Acacia Sell changes (7 Dec 2026)

- Home page: removed the embedded landing page from acacia-books.vercel.app (404 DEPLOYMENT_NOT_FOUND). The app's own home page with Log in / Create account shows instead.
- Sales Dashboard rebuilt in the same format as the CRM dashboard: greeting with your first name, 7D / 30D / 90D / 12M / Custom range, New quote and lime New sale buttons, lime Sales invoiced card, Payments received, Outstanding and Sales orders cards with trend lines, Sales invoiced chart (this period vs previous), dark Sales pipeline panel with collection rate, Recent sales, Top-selling products, Low-stock alerts, Overdue invoices and Quick actions.
- Files changed: index.html, script.js (dashboard replaced inside the existing file, no new JS), sw.js (cache version).
- All other pages (Customers, Products, Quotes, Orders, Invoices, Payments, Returns, Bulk invoicing, Credit notes, Recurring, Delivery, Statement, Reports, Settings) are untouched.
