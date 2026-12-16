# Acacia Sell changes (7 Dec 2026)

- Home page: removed the embedded landing page from acacia-books.vercel.app (404 DEPLOYMENT_NOT_FOUND). The app's own home page with Log in / Create account shows instead.
- Sales Dashboard rebuilt in the same format as the CRM dashboard: greeting with your first name, 7D / 30D / 90D / 12M / Custom range, New quote and lime New sale buttons, lime Sales invoiced card, Payments received, Outstanding and Sales orders cards with trend lines, Sales invoiced chart (this period vs previous), dark Sales pipeline panel with collection rate, Recent sales, Top-selling products, Low-stock alerts, Overdue invoices and Quick actions.
- Files changed: index.html, script.js (dashboard replaced inside the existing file, no new JS), sw.js (cache version).
- All other pages (Customers, Products, Quotes, Orders, Invoices, Payments, Returns, Bulk invoicing, Credit notes, Recurring, Delivery, Statement, Reports, Settings) are untouched.

## Dashboard period filter
- The period pills on the dashboard are now a dropdown: This financial year, Last financial year, Year to date, This month, Last month, This quarter, Last quarter, Last 30 days, Last 90 days, Last 12 months, This week, Today, All time, Custom range. From/To dates beside it show the selected range; editing them switches to Custom range.
- Financial year starts in October (set window.ACX_FISCAL_START_MONTH to 1-12 to change it); quarters follow the financial year. The default view is unchanged.
- File changed: script.js.

## Font picker (16 Dec 2026)
- Appearance > Font now lists your fonts grouped by first letter (A, B, C ... Y) as dropdown headings, plus Site default at the top.
- Web fonts load from Google Fonts only for the ones that need it (Inter, Lato, Merriweather, Montserrat, Noto Sans/Serif, Nunito, Open Sans, Playfair Display, Poppins, Quicksand, Roboto, Roboto Mono). The rest use the fonts installed on the device.
- Files changed: acacia-appearance.js, sw.js (cache version).
