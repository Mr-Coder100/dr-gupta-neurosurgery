# Dr. Harish Chandra Gupta — demonstration website

Premium specialist website prepared as a client demonstration for Dr. Harish Chandra Gupta, Consultant Neurosurgeon, Kolkata.

## Edit doctor details

Update **`src/content/site.ts`**. All names, placeholders (`XX`), locations, FAQs and copy are defined there.

Examples:
- Years of experience: `doctor.experienceYearsLabel` (`"XX+"`)
- Phone / email / WhatsApp: `contact`
- Registration number: `education.registration.number`
- Second clinic: `locations[1]`

Do not publish until the doctor verifies qualifications, affiliations, procedures and contact details.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- The appointment form is a **demo**. It does not send or store data.
- Search engines are set to `noindex` while this remains a demonstration.
- Replace `seo.siteUrl` before production.
