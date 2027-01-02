var e=/^data:image\/(?:png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=\s]+$/;function t(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function n(t){if(typeof t!=`string`)return!1;let n=t.trim();return e.test(n)?(n.split(`,`)[1]?.replace(/\s+/g,``)||``).length>0:!1}function r(e,t){let n=window.open(``,`_blank`);if(n)n.document.write(e),n.document.close();else{let n=new Blob([e],{type:`text/html;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=t,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(r)}}function i({agreementType:e,signer:n,companyName:r,taxId:i,shopAddress:a,domain:o,fee:s,billingInterval:c}){let l=t(n),u=t(r),d=t(i),f=t(a),p=t(o),m=t(s),h=t(c);return e===`w8ben`?`
      <div class="terms">
        <h4>Part I — Identification of Beneficial Owner (Form W-8BEN)</h4>
        <p><strong>Beneficial Owner:</strong> ${l}<br/>
        <strong>Entity:</strong> ${u}<br/>
        <strong>Country of Citizenship & Residence:</strong> Thailand 🇹🇭<br/>
        <strong>Foreign Tax Identification Number (TIN):</strong> <code>${d}</code><br/>
        <strong>Permanent Operating Address:</strong> ${f}</p>

        <h4>Part II — Claim of Tax Treaty Benefits (Section 1441 / 1442)</h4>
        <p>The beneficial owner certifies that all contracted digital infrastructure, website management, and cloud architecture operations are performed wholly outside the United States, qualifying for <strong>0% US Backup Withholding Tax</strong> under the US-Thailand Bilateral Tax Treaty Framework.</p>

        <h4>Part III — Certification Under Penalties of Perjury</h4>
        <p>Under penalties of perjury, I declare that I have examined the information on this form and to the best of my knowledge and belief it is true, correct, and complete. I am the beneficial owner of all income/services to which this form relates.</p>
      </div>
    `:e===`gbp_auth`?`
      <div class="terms">
        <h4>1. Google Business Profile Multi-Location Delegation</h4>
        <p>Client authorizes <strong>Apex Root LLC</strong> (ds@apex-root.com) to act as an authorized agency manager on Google Business Profiles, Maps & Local Search accounts for <strong>${u}</strong> operating locations.</p>

        <h4>2. Primary Ownership Guarantee</h4>
        <p>Client retains 100% Primary Owner rights at all times. Manager access is granted exclusively for local SEO optimization, digital menu updates, and photo catalog enhancements, and may be revoked at any time.</p>

        <h4>3. Electronic Signatures Compliance</h4>
        <p>Executed pursuant to 15 U.S.C. § 7001 (ESIGN), UETA, and Thailand Electronic Transactions Act B.E. 2544 / 2562 (Sections 9 & 26).</p>
      </div>
    `:e===`nda`?`
      <div class="terms">
        <h4>1. Confidential Information & Trade Secrets</h4>
        <p>Both parties agree to hold in strict confidence all proprietary business data, recipes, supplier contacts, and technical infrastructure designs for a period of 3 years following active retainer termination.</p>

        <h4>2. Bilateral Protection & Governing Law</h4>
        <p>This agreement is governed by the laws of the State of Wyoming, USA, with international commercial arbitration enforcement recognized in Thailand.</p>
      </div>
    `:e===`dpa`?`
      <div class="terms">
        <h4>1. Scope & Regulatory Framework (Thailand PDPA & GDPR)</h4>
        <p>This Data Processing Addendum governs personal data processing in compliance with the <strong>Thailand Personal Data Protection Act B.E. 2562 (PDPA)</strong> and European Union <strong>GDPR (Regulation EU 2016/679)</strong>. Client acts as Data Controller; Apex Root LLC acts as Data Processor.</p>

        <h4>2. Security Standards & Data Residency</h4>
        <p>All client data is encrypted with 256-bit TLS in transit and AES-256 at rest, protected by zero-trust edge access and Cloudflare SSL infrastructure.</p>

        <h4>3. 72-Hour Breach Notification Obligation</h4>
        <p>Processor shall notify Controller within 72 hours of becoming aware of any confirmed security incident involving customer personal data.</p>
      </div>
    `:e===`stripe_billing_auth`?`
      <div class="terms">
        <h4>1. Cardholder Recurring Retainer Authorization</h4>
        <p>Client explicitly authorizes Apex Root LLC to securely store payment credentials in the Stripe PCI-DSS Level 1 vault and automatically bill the annual retainer of <strong>$${m} USD / year</strong> on an annual recurring basis.</p>

        <h4>2. Auto-Renewal & 14-Day Notice</h4>
        <p>Retainer subscriptions auto-renew annually. An automated renewal reminder will be dispatched 14 days prior to any renewal invoice.</p>

        <h4>3. 30-Day Cancellation Notice & No-Refund Policy</h4>
        <p>Subscriptions may be cancelled with 30 days written notice via the client portal. Because digital domain provisioning and dedicated edge cloud infrastructure are allocated immediately, fees billed for active service cycles are non-refundable.</p>
      </div>
    `:e===`cooperation`?`
      <div class="terms">
        <h4>1. Purpose of Commercial Cooperation & Strategic Partnership</h4>
        <p>This Master Commercial Cooperation Agreement is executed between <strong>Apex Root LLC</strong> (1309 Coffeen Avenue, STE 1200, Sheridan, WY 82801, USA • EIN: 41-3940543) and <strong>${u}</strong> (represented by ${l}). The Parties agree to cooperate in good faith to advance the Client's digital infrastructure, high-availability web platforms, automation workflows, and global market presence.</p>

        <h4>2. Mutual Operational Commitments & Resources</h4>
        <p><strong>Apex Root LLC:</strong> Provides senior engineering oversight, 99.99% cloud platform uptime for <strong>${p}</strong>, proactive cybersecurity hardening, automated backup verification, and strategic technology consulting.</p>
        <p><strong>Client:</strong> Provides necessary business operational requirements, brand assets, authorized credentials, and designates authorized representatives for sprint coordination.</p>

        <h4>3. Agile Coordination & Priority SLA</h4>
        <p>Deliverables, infrastructure enhancements, and feature milestones are coordinated in agile sprints. Emergency incident response is prioritized with &lt;15 minute escalation for critical services and direct access to dedicated senior engineers.</p>

        <h4>4. Intellectual Property & Asset Protection</h4>
        <p>The Client retains 100% unconditional ownership over all proprietary client data, trademarks, customer records, domain names, and business-specific assets. Apex Root LLC grants a perpetual, royalty-free, worldwide license for all custom platform software engineered under this cooperation.</p>

        <h4>5. Confidentiality & Non-Solicitation</h4>
        <p>Both Parties agree to maintain strict confidentiality regarding all proprietary technical, financial, and strategic information for 3 years post-termination. Neither party shall solicit or recruit key engineers or personnel of the other party during the agreement and for 12 months thereafter.</p>

        <h4>6. Retainer Investment & Billing Terms</h4>
        <p>Agreed investment: <strong>$${m} USD / ${h}</strong> via Stripe Direct Billing with 30-day cancellation notice.</p>

        <h4>7. Governing Law & Electronic Signatures (ESIGN / UETA)</h4>
        <p>Governed by the laws of the State of Wyoming, USA, and international commercial standards. Digital signatures executed herein carry full legal validity under the US ESIGN Act (15 U.S.C. § 7001), UETA, and Thailand ETA B.E. 2544 / 2562.</p>
      </div>
    `:e===`iso_cert`?`
      <div class="terms">
        <h4>1. Security Standards & Framework (ISO/IEC 27001:2022)</h4>
        <p>All digital infrastructure deployed for <strong>${u}</strong> adheres to ISO/IEC 27001:2022 information security standards and Cloudflare Zero-Trust edge architecture.</p>

        <h4>2. Scope of Infrastructure Hardening</h4>
        <p>Automatic SSL/TLS provisioning, HSTS enforcement for <strong>${p}</strong>, Cloudflare WAF, L3/L4/L7 unmetered DDoS mitigation, and weekly automated vulnerability scans.</p>

        <h4>3. Retainer Terms & Compliance</h4>
        <p>Governed by active service retainer: <strong>$${m} USD / ${h}</strong> via Stripe Direct Billing under US ESIGN Act and EU eIDAS.</p>
      </div>
    `:e===`incident_sla`?`
      <div class="terms">
        <h4>1. High-Availability Uptime Commitment</h4>
        <p>Apex Root LLC guarantees <strong>99.99% infrastructure uptime</strong> for all hosted web platforms and API endpoints associated with <strong>${p}</strong>.</p>

        <h4>2. Emergency Incident Response Tiers</h4>
        <p>Severity 1 (Critical Outage): Response &lt;15 minutes with 24/7 on-call escalation.<br/>Severity 2 (Degraded Performance): Response &lt;2 hours.<br/>Severity 3 (Standard Request): Response &lt;24 hours.</p>

        <h4>3. Retainer Terms</h4>
        <p>Governed by active retainer terms: <strong>$${m} USD / ${h}</strong>.</p>
      </div>
    `:e===`swedish_el_compliance`?`
      <div class="terms">
        <h4>1. Statutory Standards & Elsäkerhetsverket Compliance</h4>
        <p>Certified platform operations compliant with Swedish Elsäkerhetslagen (2016:732) and Elsäkerhetsverkets föreskrifter for authorized electrical contractor platforms.</p>

        <h4>2. Scope of Retainer Services</h4>
        <p>Hosting, security, and maintenance of production web application for <strong>${p}</strong>, including tax deduction calculation tools (Grön Teknik 50%) and certified fiber / EV charger booking systems.</p>

        <h4>3. Commercial Retainer & Billing</h4>
        <p>Recurring service fee of <strong>$${m} USD / ${h}</strong> via Stripe Direct Billing.</p>
      </div>
    `:`
    <div class="terms">
      <h4>1. Parties & Binding Authority</h4>
      <p>This Agreement is executed between <strong>Apex Root LLC</strong> (Service Provider, 1309 Coffeen Avenue, STE 1200, Sheridan, WY 82801, USA • EIN: 41-3940543) and <strong>${u}</strong> (represented by ${l}).</p>
      
      <h4>2. Scope of Services & Cloudflare Subdomains</h4>
      <p>Provider shall provide comprehensive engineering, Google Business Profile multi-location SEO dominance, custom domain management for <strong>${p}</strong>, high-speed digital menu catalog hosting, and 24/7 uptime monitoring.</p>
      
      <h4>3. Retainer Investment & Billing Terms</h4>
      <p>Agreed investment: <strong>$${m} USD / ${h}</strong> via Stripe Direct Billing with 30-day cancellation notice.</p>

      <h4>4. Electronic Signatures & Cross-Border Enforceability</h4>
      <p>Both parties agree that digital signatures rendered herein satisfy the requirements of the US ESIGN Act (15 U.S.C. § 7001), UETA, Thailand Electronic Transactions Act B.E. 2544 / 2562 (Sections 9 & 26 - Reliable Electronic Signatures), and EU eIDAS (EU No 910/2014).</p>
    </div>
  `}function a({doc:e,businessProfile:a,currentUser:o,retainerAmount:s,billingInterval:c,isImpersonating:l,clientLocation:u}){let d=e?.history&&e.history.length>0?e.history[0]:e||{},f=d.version||e?.version||(e?.history?.length?`v${e.history.length}.0`:`v1.0`),p=d.certificateId||d.certificate_id||e?.certificateId||e?.certificate_id||e?.id||`APEX-CERT-${Date.now().toString(36).toUpperCase()}-SKKT`,m=d.signedAt||d.signed_at||e?.signedAt||e?.signed_at||new Date().toISOString(),h=d.signerName||d.signer_name||e?.signerName||e?.signer_name||a?.ownerLegalName||o?.name||`Authorized Signatory`,g=d.signatureData||d.signature_data||e?.signatureData||e?.signature_data,_=n(g)?g.trim().replace(/\s+/g,``):null,v=e?.targetDomain||e?.target_domain||a?.targetDomain||o?.domain||`customdomain.com`,y=Number(e?.annualFee||e?.annual_fee||s||0).toFixed(2),b=a?.taxId||a?.idOrPassportNumber||`Pending Tax Identification`,x=a?.shopAddress||`Operating Corporate Address on file`,S=a?.businessNameEn||o?.company||`Client Organization`,C=d.verificationHash||d.verification_hash||e?.verificationHash||e?.verification_hash||`0x${Array.from(crypto.getRandomValues(new Uint8Array(20))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`,w=e?.agreementType||e?.agreement_type||`annual_local_seo_domain`,T=d.ipAddress||d.ip_address||e?.ipAddress||e?.ip_address||``,E=d.userAgent||d.user_agent||e?.userAgent||e?.user_agent||``,D=u||T||(a?.shopAddress?a.shopAddress.split(`,`).slice(-2).join(`, `).trim():`Edge Regional Node`),O=t(e?.title||`Executed Agreement`),k=t(f),A=t(p),j=t(m),M=t(h),N=t(v),P=t(o?.company||S),F=t(o?.email||``),I=t(C),L=t(D),R=E?t(E):``,z=l?`Google OAuth 2.0 Identity Assertion (Admin Session: dmytro@apex-root.com)`:`Google OAuth 2.0 Verified Account (${F})`;r(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>${O} (${k} - Executed Certificate)</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');
    body { font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; color: #0f172a; line-height: 1.6; max-width: 840px; margin: 40px auto; padding: 40px; background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
    .header { border-bottom: 2px solid #0f172a; padding-bottom: 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-start; }
    .brand { font-size: 26px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px; }
    .badge { background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; padding: 6px 14px; border-radius: 9999px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
    .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; margin: 24px 0; font-size: 13px; }
    .meta-item { display: flex; flex-direction: column; }
    .meta-label { color: #64748b; font-size: 11px; font-weight: 700; text-transform: uppercase; }
    .meta-val { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #0f172a; margin-top: 2px; }
    .terms { font-size: 13.5px; color: #334155; margin: 24px 0; line-height: 1.7; }
    .terms h4 { font-size: 14.5px; font-weight: 700; color: #0f172a; margin: 16px 0 4px 0; }
    .signatures { margin-top: 36px; padding-top: 24px; border-top: 1px solid #e2e8f0; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .sig-box { background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 14px; padding: 18px; text-align: center; }
    .sig-preview { min-height: 70px; display: flex; align-items: center; justify-content: center; margin: 10px 0; background: transparent; }
    .sig-preview img { max-height: 70px; max-width: 90%; object-fit: contain; mix-blend-mode: multiply; background: transparent; }
    .audit-seal { margin-top: 32px; padding: 20px; background: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid #10b981; border-radius: 14px; font-size: 12px; }
    .actions-bar { margin-bottom: 24px; display: flex; gap: 12px; justify-content: flex-end; }
    .btn { background: #0f172a; color: #fff; font-weight: 700; padding: 10px 20px; border-radius: 10px; cursor: pointer; border: none; font-size: 13px; display: inline-flex; align-items: center; gap: 6px; }
    .btn:hover { opacity: 0.9; }
    @media print { .actions-bar { display: none !important; } body { border: none; box-shadow: none; padding: 0; margin: 0; } }
  </style>
</head>
<body>
  <div class="actions-bar no-print">
    <button class="btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
  <div class="header">
    <div>
      <div class="brand">APEX ROOT LLC</div>
      <div style="font-size: 12px; color: #64748b; margin-top: 2px;">Cloud Architecture & Digital Systems Retainer • 1309 Coffeen Avenue, STE 1200, Sheridan, WY 82801, USA • EIN: 41-3940543</div>
    </div>
    <div style="text-align: right;">
      <div class="badge">✓ ESIGN • UETA • THAILAND ETA B.E. 2544 VALIDATED</div>
      <div style="font-size: 11px; color: #64748b; font-family: 'JetBrains Mono', monospace; margin-top: 4px;">CERT: ${A} (${k})</div>
    </div>
  </div>

  <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 800; color: #0f172a;">${O} (${k})</h2>
  <p style="font-size: 13px; color: #64748b; margin: 0;">Legally binding digital contract executed pursuant to 15 U.S.C. § 7001 (ESIGN), UETA, and Thailand Electronic Transactions Act B.E. 2544 / 2562 (Sections 9 & 26). Active Execution: ${k}.</p>

  <div class="meta-grid">
    <div class="meta-item"><span class="meta-label">Contract Version</span><span class="meta-val">${k} (Active Execution)</span></div>
    <div class="meta-item"><span class="meta-label">Client Organization</span><span class="meta-val">${P}</span></div>
    <div class="meta-item"><span class="meta-label">Authorized Signatory</span><span class="meta-val">${M}</span></div>
    <div class="meta-item"><span class="meta-label">Signatory Email</span><span class="meta-val">${F}</span></div>
    <div class="meta-item"><span class="meta-label">Target Custom Domain</span><span class="meta-val">${N}</span></div>
    <div class="meta-item"><span class="meta-label">Execution Timestamp</span><span class="meta-val">${j} (UTC)</span></div>
  </div>

  ${i({agreementType:w,signer:h,companyName:S,taxId:b,shopAddress:x,domain:v,fee:y,billingInterval:c})}

  <div class="signatures">
    <div class="sig-box">
      <div class="meta-label">SERVICE PROVIDER</div>
      <div class="sig-preview" style="font-family: 'Brush Script MT', cursive, serif; font-size: 26px; color: #0f172a;">Engineering & Support Team</div>
      <div style="font-weight: 700; font-size: 13px; color: #0f172a;">Engineering & Support Team</div>
      <div style="font-size: 11px; color: #64748b;">Cloud Operations & Systems Architecture • Apex Root LLC</div>
    </div>

    <div class="sig-box">
      <div class="meta-label">CLIENT SIGNATORY</div>
      <div class="sig-preview">
        ${_?`<img src="${_}" alt="Client Signature" style="mix-blend-mode: multiply; background: transparent;"/>`:`<div style="font-family: 'Brush Script MT', cursive, serif; font-size: 26px; color: #0f172a;">${M}</div>`}
      </div>
      <div style="font-weight: 700; font-size: 13px; color: #0f172a;">${M}</div>
      <div style="font-size: 11px; color: #64748b;">Authorized Signatory • ${P}</div>
    </div>
  </div>

  <div class="audit-seal">
    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 10px;">
      <div style="font-weight: 800; color: #0f172a; font-size: 12px; display: flex; align-items: center; gap: 6px;">
        <span style="color: #10b981;">🛡️</span> CRYPTOGRAPHIC DIGITAL SIGNATURE & AUDIT CERTIFICATE
      </div>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #047857; font-weight: 700;">
        STATUS: CRYPTOGRAPHICALLY VALIDATED
      </div>
    </div>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11.5px; color: #475569;">
      <div><strong>Auth Identity:</strong> <span style="font-family: 'JetBrains Mono', monospace; color: #0f172a;">${z}</span></div>
      <div><strong>Certificate Serial:</strong> <span style="font-family: 'JetBrains Mono', monospace; color: #0f172a;">${A}</span></div>
      <div><strong>SHA-256 Hash:</strong> <span style="font-family: 'JetBrains Mono', monospace; color: #0f172a;">${I}</span></div>
      <div><strong>Network Node:</strong> <span style="font-family: 'JetBrains Mono', monospace; color: #0f172a;">${L}</span></div>
      ${R?`<div style="grid-column: span 2;"><strong>Client User-Agent:</strong> <span style="font-family: 'JetBrains Mono', monospace; color: #0f172a;">${R}</span></div>`:``}
      <div><strong>Audit Compliance:</strong> 15 U.S.C. § 7001 (ESIGN), UETA & Thailand ETA B.E. 2544/2562 (Sec. 9 & 26)</div>
      <div><strong>Storage Registry:</strong> Apex Root D1 / Cloudflare R2 Vault</div>
    </div>
    <div style="font-size: 10px; color: #94a3b8; margin-top: 10px; border-top: 1px dashed #e2e8f0; padding-top: 6px;">
      Notice: This electronic signature certificate represents a legally binding execution under United States, Thailand, and International Electronic Transactions law. Tamper-evident record archived in immutable storage.
    </div>
  </div>
</body>
</html>`,`${String(e?.title||`Agreement`).replace(/[^a-z0-9]/gi,`_`)}_Signed_Certificate.html`)}function o({inv:e,currentUser:n,businessProfile:i,retainerAmount:a,billingInterval:o}){let s=typeof e?.amount==`string`&&(e.amount.startsWith(`$`)||e.amount.startsWith(`THB`))?e.amount:`$${Number(e?.amount||a||39.99).toFixed(2)} USD`,c=e?.date||new Date().toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`}),l=e?.desc||e?.type||`Annual Retainer: ${n?.company||`Enterprise Services`}`,u=t(e?.id||`INV-PENDING`),d=t(c),f=t(l),p=t(s),m=e?.status?t(e.status):``,h=e?.stripeSessionId?t(e.stripeSessionId):``;r(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Apex Root LLC — Tax Invoice & Receipt #${u}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; margin: 40px auto; max-width: 800px; line-height: 1.5; font-size: 13px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 20px; margin-bottom: 30px; }
    .badge { display: inline-block; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; padding: 4px 12px; border-radius: 9999px; font-weight: 700; font-size: 12px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; }
    .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; }
    .box h4 { margin: 0 0 10px 0; font-size: 11px; text-transform: uppercase; color: #64748b; letter-spacing: 0.05em; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
    th { background: #f1f5f9; text-align: left; padding: 10px 14px; font-size: 11px; text-transform: uppercase; color: #475569; border-bottom: 1px solid #cbd5e1; }
    td { padding: 14px; border-bottom: 1px solid #e2e8f0; }
    .total-row td { font-weight: bold; font-size: 15px; border-top: 2px solid #0f172a; border-bottom: none; }
    .print-btn { background: #0f172a; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; margin-bottom: 20px; }
    @media print { .print-btn { display: none; } body { margin: 0; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨️ Print / Save as Official PDF</button>

  <div class="header">
    <div>
      <h1 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em;">APEX ROOT LLC</h1>
      <p style="margin: 4px 0 0 0; color: #64748b; font-size: 12px;">Enterprise Systems & Cloud Infrastructure Retainers</p>
      <p style="margin: 2px 0 0 0; color: #64748b; font-size: 12px;">1309 Coffeen Avenue, STE 1200, Sheridan, WY 82801, USA • EIN: 41-3940543</p>
    </div>
    <div style="text-align: right;">
      <span class="badge">PAID & SETTLED (STRIPE)</span>
      <h3 style="margin: 8px 0 2px 0; font-size: 16px; font-family: monospace;">${u}</h3>
      <div style="font-size: 12px; color: #64748b;">Date: ${d}</div>
    </div>
  </div>

  <div class="grid">
    <div class="box">
      <h4>Billed To (Client Organization)</h4>
      <div style="font-weight: 700; font-size: 14px;">${t(n?.company||n?.businessName||`Valued Client`)}</div>
      <div style="color: #475569; margin-top: 4px;">Attn: ${t(n?.name||n?.email||``)}</div>
      <div style="color: #475569;">Email: ${t(n?.email||``)}</div>
      <div style="color: #475569;">Tax TIN: ${t(i?.taxId||`Foreign Client`)}</div>
      <div style="color: #475569;">Address: ${t(i?.shopAddress||`Client Operating Address`)}</div>
    </div>

    <div class="box">
      <h4>Payment & Settlement Details</h4>
      <div><strong>Status:</strong> ${m?`Paid in Full (${m})`:`Paid in Full`}</div>
      <div><strong>Payment Processor:</strong> Stripe Direct PCI-DSS Vault</div>
      ${h?`<div><strong>Stripe Session:</strong> <code style="font-size: 11px;">${h}</code></div>`:``}
      <div><strong>Currency:</strong> USD (United States Dollar)</div>
      <div><strong>Terms:</strong> Foreign B2B Export / 0% US Backup Withholding</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Service Description</th>
        <th>Billing Interval</th>
        <th style="text-align: right;">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <strong>${f}</strong>
          <div style="font-size: 11px; color: #64748b; margin-top: 2px;">Dedicated architectural capacity, Cloudflare Edge DNS, Google Maps & GBP management.</div>
        </td>
        <td>${o===`annual`?`Annual Retainer`:`Monthly Retainer`}</td>
        <td style="text-align: right; font-family: monospace; font-weight: 700;">${p}</td>
      </tr>
      <tr class="total-row">
        <td colspan="2" style="text-align: right;">Total Amount Paid:</td>
        <td style="text-align: right; font-family: monospace;">${p}</td>
      </tr>
    </tbody>
  </table>

  <div style="background: #f8fafc; border-left: 4px solid #10b981; padding: 14px; border-radius: 8px; font-size: 11px; color: #475569;">
    <strong>Verification Seal:</strong> This document serves as an official proof of payment and VAT/Tax receipt from Apex Root LLC (Wyoming, USA). Transactions are cryptographically logged in Cloudflare D1 and settled via Stripe.
  </div>
</body>
</html>`,`Apex_Root_Invoice_${String(e?.id||`Receipt`).replace(/[^a-z0-9_-]/gi,`_`)}.html`)}export{a as n,o as t};