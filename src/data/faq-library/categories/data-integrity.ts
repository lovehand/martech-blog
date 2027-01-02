import { editorialFaq, semrushFaq, source, sources, type FAQ } from "../model.ts";

const local = {
  keys: source("Primary and foreign key constraints", "https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints", "Microsoft Learn"),
  uniqueCheck: source("Unique constraints and check constraints", "https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints", "Microsoft Learn"),
  auditTrail: source("Audit trail", "https://csrc.nist.gov/glossary/term/audit_trail", "NIST CSRC"),
  digitalSignature: source("Digital signature", "https://csrc.nist.gov/glossary/term/digital_signature", "NIST CSRC"),
  checksum: source("Checksum", "https://csrc.nist.gov/glossary/term/checksum", "NIST CSRC"),
  hashCollision: source("Collision resistance", "https://csrc.nist.gov/glossary/term/Collision_resistance", "NIST CSRC", "2027-01-02"),
  sharedResponsibility: source("Shared Responsibility Model", "https://aws.amazon.com/compliance/shared-responsibility-model/", "Amazon Web Services", "2027-01-02"),
  objectLock: source("Locking objects with Object Lock", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html", "Amazon Web Services"),
  leadingZeros: source("Keeping leading zeros and large numbers", "https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7", "Microsoft Support"),
  cellValidation: source("Apply data validation to cells", "https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249", "Microsoft Support")
};

const faqs: FAQ[] = [
  semrushFaq({
    id: "faq-data-integrity-meaning", category: "data-integrity", subtopic: "Core concepts", anchorId: "what-is-data-integrity",
    keyword: "what is data integrity", intent: "Informational", volume: 3600, difficulty: 43,
    secondaryKeywords: ["what does data integrity mean", "what does integrity of data mean"],
    question: "What is data integrity?",
    answer: "Data integrity means data stays accurate, complete and consistent across its lifecycle, and is not changed in an unauthorized or accidental way. AWS describes it as covering both physical integrity (the storage and hardware keep data intact) and logical integrity (the values stay correct and consistent as they are used and moved). In information security the term is narrower: NIST defines it as the property that data has not been altered in an unauthorized manner.\n\nFor a marketing team, an integrity failure looks like a CRM contact linked to a deleted account, an opt-out that never reached the email platform or a revenue figure that changes between two exports of the same report. Say which meaning you intend when a team sets integrity goals. The [customer data management guide](/blog/customer-data-management/) covers the operational side.",
    articles: ["/blog/customer-data-management/", "/blog/crm-database-guide/", "/blog/what-is-data-quality/"],
    related: ["data-governance", "data-integration", "marketing-reporting"],
    sources: [sources.awsIntegrity, sources.nistIntegrity]
  }),
  semrushFaq({
    id: "faq-data-integrity-why", category: "data-integrity", subtopic: "Core concepts", anchorId: "why-is-data-integrity-important",
    keyword: "why is data integrity important", intent: "Informational", volume: 90, difficulty: 43,
    secondaryKeywords: ["what is data integrity and why is it necessary"],
    question: "Why is data integrity important?",
    answer: "Data integrity is necessary because every report, automation and decision built on the data inherits its errors. If a lead's owner field is wrong, routing sends the lead to the wrong rep. If an unsubscribe flag is lost in a sync, the next campaign emails someone who opted out. If spend is loaded twice, return on ad spend looks half as good as it is.\n\nThe cost of a lost or altered value grows the further it travels. A mistake caught at the form costs one correction; the same mistake copied into the CRM, the warehouse and three ad audiences needs tracing and fixing in each place, and some decisions made on it cannot be undone. Integrity controls exist to catch problems at the point of entry or transfer. The [CRM database guide](/blog/crm-database-guide/) shows where those errors usually start.",
    articles: ["/blog/crm-database-guide/", "/blog/customer-data-management/", "/blog/marketing-kpis/"],
    related: ["data-governance", "marketing-reporting", "data-integration"],
    sources: [sources.awsIntegrity]
  }),
  semrushFaq({
    id: "faq-data-integrity-security", category: "data-integrity", subtopic: "Core concepts", anchorId: "data-integrity-vs-data-security",
    keyword: "what is data security and integrity", intent: "Informational", volume: 70, difficulty: 35,
    question: "What is the difference between data integrity and data security?",
    answer: "Data integrity is a property of the data: whether it remains correct, complete and free of improper changes. Data security is the set of safeguards that protect information and systems, usually described as preserving confidentiality, integrity and availability. Integrity is one of the goals security serves, alongside keeping data private and keeping it accessible.\n\nThe overlap is partial. Access controls, audit logs and checksums are security controls that help preserve integrity. But a perfectly secured database can still hold wrong data if a user typed an incorrect value or an integration mapped a field badly. Integrity therefore also needs validation, reconciliation and data quality checks that security teams do not own. The [GDPR and CCPA compliance guide](/blog/gdpr-ccpa-marketing-compliance/) covers related privacy duties.",
    articles: ["/blog/gdpr-ccpa-marketing-compliance/", "/blog/customer-data-management/"],
    related: ["data-governance", "consent-management", "data-integration"],
    sources: [sources.nistIntegrity]
  }),
  editorialFaq({
    id: "faq-data-integrity-physical-vs-logical", category: "data-integrity", subtopic: "Core concepts", origin: "Authoritative documentation",
    question: "What is the difference between physical and logical data integrity?",
    answer: "Physical integrity is about keeping stored data intact despite hardware faults, power loss, storage corruption or disasters. Logical integrity is about keeping values correct and consistent as people and systems read, change and move them: valid values, unique records and relationships that point to real records.\n\nMarketing teams on cloud software rarely manage physical integrity directly; the provider runs the disks and data centers. Customers still need to define and validate their business data, but the division of responsibility for configuration, recovery and other controls depends on the service. A SaaS CRM, for example, may not prevent a user from creating a duplicate contact or an import from writing a postal code without its leading zero unless the right rules are configured. The [CRM database guide](/blog/crm-database-guide/) covers the logical controls teams can set.",
    articles: ["/blog/crm-database-guide/", "/blog/what-is-a-data-warehouse/"],
    related: ["data-governance", "data-warehouses"],
    sources: [sources.awsIntegrity]
  }),
  editorialFaq({
    id: "faq-data-integrity-vs-data-quality", category: "data-integrity", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What is the difference between data integrity and data quality?",
    answer: "Data quality measures how fit data is for a particular use, across dimensions such as accuracy, completeness, timeliness, validity and uniqueness. Data integrity focuses on whether data stays correct and unaltered as it is stored, changed and moved, using controls such as constraints, validation, access limits and audit trails.\n\nThey overlap, but they fail differently. A phone field can keep perfect integrity, unchanged since entry, while having poor quality because it was never accurate. And a high-quality dataset can lose integrity when a sync truncates a field or overwrites good values with blanks. In practice, quality rules tell you what correct looks like, and integrity controls keep it that way. The [data quality guide](/blog/what-is-data-quality/) explains how to set quality standards.",
    articles: ["/blog/what-is-data-quality/", "/blog/what-is-data-governance/"],
    related: ["data-governance", "marketing-reporting"]
  }),
  editorialFaq({
    id: "faq-data-integrity-common-causes", category: "data-integrity", subtopic: "Core concepts", origin: "MarTech Blog content",
    question: "What usually causes data integrity problems?",
    answer: "Most integrity problems in marketing systems come from ordinary operations rather than attacks. Common causes are manual entry into free-text fields, CSV imports with mismatched columns, integrations that overwrite values or create duplicates, merges that drop associated records, spreadsheet edits that reformat IDs and dates, and field definitions that change without the syncs being updated.\n\nLess frequent but more serious causes include bugs in scripts that update many records at once, expired or over-permissioned credentials, storage or transfer errors and deliberate unauthorized changes. Map where data enters and moves in your stack, and put controls at those points first. The [customer data management guide](/blog/customer-data-management/) lists the problems teams meet most often, such as duplicates and inconsistent formats.",
    articles: ["/blog/customer-data-management/", "/blog/crm-database-guide/"],
    related: ["data-governance", "data-integration", "crm-software"]
  }),
  editorialFaq({
    id: "faq-data-integrity-types", category: "data-integrity", subtopic: "Database integrity rules", origin: "Authoritative documentation",
    question: "What are the main types of data integrity?",
    answer: "Within logical integrity, four types are commonly described. Entity integrity means each record is unique and identifiable, usually through a primary key. Referential integrity means relationships between tables point to records that exist. Domain integrity means each value falls within an allowed type, format or list. User-defined integrity covers business rules specific to your organization, such as \"close date cannot be earlier than create date\".\n\nAWS groups these under logical integrity, with physical integrity as the separate concern of keeping stored data intact. In a CRM, the same ideas appear as unique record IDs, lookup fields between contacts and accounts, picklists and validation rules. The [CRM database guide](/blog/crm-database-guide/) shows how each one is set up in practice.",
    articles: ["/blog/crm-database-guide/"],
    related: ["data-governance", "crm-software"],
    sources: [sources.awsIntegrity]
  }),
  editorialFaq({
    id: "faq-data-integrity-entity-integrity", category: "data-integrity", subtopic: "Database integrity rules", origin: "Authoritative documentation",
    question: "What is entity integrity?",
    answer: "Entity integrity requires every row in a table to be uniquely identifiable, so no two records can be confused and none lacks an identifier. Databases enforce it with a primary key: Microsoft's SQL Server documentation explains that a primary key constraint guarantees unique values, creates a unique index and does not allow NULL values in its columns.\n\nFor marketing data, the useful lesson is to join and sync on stable system IDs, not on names or email addresses, which change and can be shared. A primary key stops two rows having the same ID; it does not stop the same person appearing twice under two IDs. That second problem needs duplicate detection and merge rules, which the [CRM database guide](/blog/crm-database-guide/) covers.",
    articles: ["/blog/crm-database-guide/", "/blog/customer-identity-resolution/"],
    related: ["identity-resolution", "crm-software"],
    sources: [local.keys]
  }),
  editorialFaq({
    id: "faq-data-integrity-referential-integrity", category: "data-integrity", subtopic: "Database integrity rules", origin: "MarTech Blog content",
    question: "What is referential integrity in a CRM?",
    answer: "Referential integrity means every reference from one record to another points to a record that exists. A contact's account lookup should name a real account, and an opportunity's owner should be an active user. When the referenced record is deleted, the system needs a rule: block the deletion, delete the dependent records too (cascade) or clear the reference.\n\nOrphaned records are the usual symptom of broken referential integrity: activities with no contact, opportunities tied to a deleted account or campaign members pointing to a campaign that was removed. They distort reports and can break automation. Choose the deletion rule deliberately for each relationship and check for orphans after imports and merges. The [CRM database guide](/blog/crm-database-guide/) describes the block, cascade and clear options.",
    articles: ["/blog/crm-database-guide/", "/blog/crm-migration/"],
    related: ["crm-software", "data-governance"],
    sources: [local.keys]
  }),
  editorialFaq({
    id: "faq-data-integrity-domain-integrity", category: "data-integrity", subtopic: "Database integrity rules", origin: "MarTech Blog content",
    question: "What is domain integrity, and how do picklists support it?",
    answer: "Domain integrity means every value in a field belongs to its allowed set: the right data type, a valid format and, where relevant, one of a fixed list of options. A country field that accepts only ISO country codes, or a lead source field limited to defined values, both enforce domain integrity.\n\nIn marketing systems, picklists are the simplest tool. A free-text lead source field collects \"Web\", \"website\" and \"web site\", which then appear as three sources in every report. Replace such fields with picklists, add format rules for emails, phone numbers and dates, and map incoming values from forms and integrations to the allowed list rather than letting new values through. The [CRM database guide](/blog/crm-database-guide/) recommends picklists for exactly these fields.",
    articles: ["/blog/crm-database-guide/", "/blog/what-is-data-quality/"],
    related: ["crm-software", "data-governance"],
    sources: [local.uniqueCheck]
  }),
  editorialFaq({
    id: "faq-data-integrity-constraints", category: "data-integrity", subtopic: "Database integrity rules", origin: "Authoritative documentation",
    question: "Which database constraints help protect data integrity?",
    answer: "The main constraints are PRIMARY KEY (each row is unique and has an identifier), FOREIGN KEY (a reference must match an existing row in another table), UNIQUE (no duplicate values in a column), NOT NULL (a value is required) and CHECK (a value must satisfy a condition, such as a discount between 0 and 100). Microsoft's SQL Server documentation notes that a UNIQUE constraint still allows one NULL value per column, so pair it with NOT NULL when a value must always exist.\n\nConstraints reject bad data at write time, which is cheaper than finding it in a report. Their limits are that they only see one database and only enforce what you define. Some cloud warehouses used for marketing analytics do not enforce key constraints, so teams add data tests in the pipeline instead, as the [data pipeline guide](/blog/what-is-a-data-pipeline/) describes.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/what-is-a-data-warehouse/"],
    related: ["marketing-data-engineering", "data-warehouses"],
    sources: [local.keys, local.uniqueCheck]
  }),
  editorialFaq({
    id: "faq-data-integrity-transactions", category: "data-integrity", subtopic: "Database integrity rules", origin: "Authoritative documentation",
    question: "How do database transactions protect data integrity?",
    answer: "A transaction groups related changes so they succeed or fail together. Transactional databases follow the ACID properties: atomicity (all changes apply or none do), consistency (the data moves from one valid state to another), isolation (concurrent transactions do not see each other's partial work) and durability (committed changes survive failures). AWS cites these properties when explaining how online transaction processing systems keep data consistent while many users write at once.\n\nA marketing example: converting a lead creates a contact, an account and an opportunity. If the process fails halfway without a transaction, you can be left with a contact and no account. Many SaaS APIs do not offer multi-record transactions, so integrations that write several related records should check each step and clean up or retry partial results. The [CRM integration guide](/blog/crm-integration/) covers testing for partial failures.",
    articles: ["/blog/crm-integration/", "/blog/crm-database-guide/"],
    related: ["data-integration", "crm-software"],
    sources: [sources.awsIntegrity]
  }),
  semrushFaq({
    id: "faq-data-integrity-hash", category: "data-integrity", subtopic: "Verification controls", anchorId: "how-hash-functions-contribute-to-data-integrity",
    keyword: "how does a hash function contribute to data integrity", intent: "Informational", volume: 880, difficulty: 32,
    question: "How does a hash function contribute to data integrity?",
    answer: "A cryptographic hash function maps any input to a fixed-length digest. A change to the input will normally produce a different digest, but collisions are possible because the output has a fixed length. Cryptographic hash functions are designed to make finding a collision computationally infeasible. To check integrity, compute the digest when data is created or sent, store it with a trusted reference, then recompute it and compare. A match is evidence that the data matches that reference, assuming the reference itself has not been changed.\n\nA hash cannot show that the original data was accurate, only whether it matches the reference. If someone can replace both a file and its stored digest, the comparison proves nothing, which is why digital signatures or a separately protected reference are used when tampering is a concern. Amazon S3, for example, can calculate checksums on upload so you can confirm the stored object matches what you sent.",
    articles: ["/blog/customer-data-management/", "/blog/what-is-a-data-pipeline/"],
    related: ["data-governance", "data-integration"],
    sources: [sources.s3Checksums, local.checksum, local.hashCollision]
  }),
  editorialFaq({
    id: "faq-data-integrity-checksum-hash-signature", category: "data-integrity", subtopic: "Verification controls", origin: "Authoritative documentation",
    question: "What is the difference between a checksum, a hash and a digital signature?",
    answer: "A checksum is a value computed on data to detect errors or manipulation, stored or sent alongside it; simple checksums such as CRCs are good at catching accidental corruption but are easy to forge. A cryptographic hash is a stronger digest that makes it practically infeasible to create a different input with the same value. A digital signature applies a private key to the data's hash, so anyone with the public key can confirm who signed it and that it has not changed. NIST describes signatures as providing origin authentication, data integrity and non-repudiation.\n\nChoose by threat. To catch transfer errors in a nightly file, a checksum or hash is enough. To confirm a file really came from a partner and was not altered on the way, use a signature or a hash shared over a separate trusted channel.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/customer-data-integration/"],
    related: ["data-integration", "data-governance"],
    sources: [local.checksum, local.digitalSignature]
  }),
  editorialFaq({
    id: "faq-data-integrity-file-transfer-checks", category: "data-integrity", subtopic: "Verification controls", origin: "Authoritative documentation",
    question: "How do you check that a data file arrived complete and unchanged?",
    answer: "Ask the sender for a checksum and a record count with every file, and verify both on arrival before loading. A matching checksum shows the bytes are unchanged; a matching row count catches files that were cut short or exported with a filter. Then validate the structure: expected column names and order, data types, date formats and no unexpected blanks in required fields.\n\nCloud storage can do part of this. Amazon S3, for example, supports checksum algorithms such as CRC64NVME and SHA-256 and can validate them when the object is uploaded. Quarantine files that fail any check instead of loading them, and alert the owner. A totals check, such as summed order revenue against the sender's figure, catches problems that a checksum cannot, like a correct file built from the wrong query. The [data pipeline guide](/blog/what-is-a-data-pipeline/) covers related checks.",
    articles: ["/blog/what-is-a-data-pipeline/", "/blog/customer-data-integration/"],
    related: ["data-integration", "marketing-data-engineering"],
    sources: [sources.s3Checksums]
  }),
  editorialFaq({
    id: "faq-data-integrity-audit-trail", category: "data-integrity", subtopic: "Verification controls", origin: "Authoritative documentation",
    question: "What is an audit trail, and how does it support data integrity?",
    answer: "An audit trail is a chronological record that lets you reconstruct the sequence of activities around a record or system: who changed what, when, from which value to which value and through which process. NIST defines it as a record that allows the sequence of activities to be reconstructed and examined.\n\nAudit trails do not prevent errors, but they make them traceable and reversible. When a lead's status flips unexpectedly, field history shows whether a user, a workflow or an integration made the change, which tells you what to fix. Turn on field history for important fields such as owner, lifecycle stage, consent status and amount, keep the history long enough to investigate, and restrict who can alter or delete it. The [customer data management guide](/blog/customer-data-management/) recommends separating these duties.",
    articles: ["/blog/customer-data-management/", "/blog/what-is-data-lineage/"],
    related: ["data-governance", "crm-software"],
    sources: [local.auditTrail]
  }),
  editorialFaq({
    id: "faq-data-integrity-immutable-storage", category: "data-integrity", subtopic: "Verification controls", origin: "Authoritative documentation",
    question: "What is immutable or WORM storage, and when is it useful?",
    answer: "WORM (write once, read many) storage protects data from changes or deletion under defined controls and for a set period. Amazon S3 Object Lock requires bucket versioning and supports retention periods and legal holds. In compliance mode, an object version cannot be overwritten or deleted during its retention period, including by the account root user. Governance mode allows specially permissioned users to bypass retention controls.\n\nWORM storage can help protect records such as consent logs or archived reporting exports from accidental changes. It can also conflict with a request to correct or erase personal data, so decide whether and how it applies with privacy and legal owners before locking customer records. The [data lake guide](/blog/what-is-a-data-lake/) covers storage layers where this may fit.",
    articles: ["/blog/what-is-a-data-lake/", "/blog/gdpr-ccpa-marketing-compliance/"],
    related: ["data-warehouses", "consent-management", "data-governance"],
    sources: [local.objectLock]
  }),
  editorialFaq({
    id: "faq-data-integrity-backups", category: "data-integrity", subtopic: "Verification controls", origin: "MarTech Blog content",
    question: "How do backups support data integrity?",
    answer: "Backups give you a known-good copy to restore when data is corrupted, deleted or overwritten. The [CRM database guide](/blog/crm-database-guide/) recommends exporting the current database before any import so the change can be reverted if it goes wrong; the same habit applies before bulk updates, merges and new integrations.\n\nA backup only helps if it can be restored. Check that it includes related objects and attachments as well as the main records, keep enough history to go back before a slow problem started, and test a restore to a sandbox on a schedule. Know too how a restore affects records that changed after the backup, because overwriting a whole object can undo valid work. Many SaaS platforms limit native recovery options, so confirm what your vendor provides.",
    articles: ["/blog/crm-database-guide/", "/blog/crm-migration/"],
    related: ["crm-software", "data-governance"]
  }),
  editorialFaq({
    id: "faq-data-integrity-access-controls", category: "data-integrity", subtopic: "Verification controls", origin: "MarTech Blog content",
    question: "How do access controls and separation of duties protect data integrity?",
    answer: "Access controls limit who can create, edit, delete, import and export records, so fewer people and processes can damage data by mistake or on purpose. Give each user and integration the narrowest permissions its job needs, restrict bulk import and mass update tools to trained admins, and lock fields that only one system should write.\n\nSeparation of duties adds a second check. The person who can change important data should not also be able to change or delete the audit log that records it. The [customer data management guide](/blog/customer-data-management/) suggests that small teams may combine these roles, while larger teams should separate them. Review permissions after role changes and remove access for departed staff and retired integrations promptly.",
    articles: ["/blog/customer-data-management/", "/blog/martech-stack-audit-checklist/"],
    related: ["data-governance", "marketing-technology"]
  }),
  semrushFaq({
    id: "faq-data-integrity-protect", category: "data-integrity", subtopic: "Protecting marketing data",
    keyword: "how do you protect the integrity of data", intent: "Informational", volume: 50, difficulty: 5,
    secondaryKeywords: ["how to protect integrity of data"],
    question: "How do you protect the integrity of data?",
    answer: "Protect integrity by limiting who and what can change data, detecting changes you did not intend and keeping a way back. In practice: grant least-privilege access to users and integrations, separate the ability to change data from the ability to change its audit log, keep field history on important fields, verify files and transfers with checksums, back up before bulk changes and keep critical archives in storage that cannot be overwritten.\n\nThese safeguards guard against unauthorized and accidental changes after data exists. They work alongside, not instead of, validation rules that stop bad data entering in the first place. Test them occasionally: try a restore, review who holds admin rights and check that alerts on unusual bulk deletions reach someone. The [customer data management guide](/blog/customer-data-management/) covers roles and audit logging.",
    articles: ["/blog/customer-data-management/", "/blog/crm-database-guide/"],
    related: ["data-governance", "consent-management", "data-integration"],
    sources: [sources.nistIntegrity, sources.s3Checksums]
  }),
  semrushFaq({
    id: "faq-data-integrity-maintain", category: "data-integrity", subtopic: "Protecting marketing data", anchorId: "how-to-maintain-data-integrity",
    keyword: "how to maintain data integrity", intent: "Informational", volume: 70, difficulty: 31,
    secondaryKeywords: ["how to ensure data integrity", "how do you ensure data integrity", "how to ensure integrity of data", "how to achieve data integrity"],
    question: "How do you maintain data integrity?",
    answer: "Maintaining integrity is a routine, not a one-time cleanup. Define what correct looks like for each important field (meaning, format, allowed values, owner), then enforce it where data enters: required fields, picklists and validation rules on forms and records, and mapping rules on every integration. Use constraints or pipeline tests to reject records that break the rules.\n\nThen check on a schedule. Reconcile counts and totals between systems, run duplicate and orphan reports, review integration error queues and investigate unexpected changes using field history. The [CRM database guide](/blog/crm-database-guide/) suggests monthly duplicate reviews and quarterly checks of fields and integrations. Assign each check to a named owner, fix problems at the source rather than patching reports, and record recurring issues so the rule that should have caught them gets updated.",
    articles: ["/blog/crm-database-guide/", "/blog/customer-data-management/", "/blog/what-is-data-quality/"],
    related: ["data-governance", "data-integration", "marketing-reporting"],
    sources: [sources.awsIntegrity]
  }),
  editorialFaq({
    id: "faq-data-integrity-input-validation", category: "data-integrity", subtopic: "Protecting marketing data", origin: "Authoritative documentation",
    question: "How does input validation protect data integrity?",
    answer: "Input validation checks a value at the moment it is entered and rejects or flags it if it breaks a rule, so bad data never reaches the database. Examples include requiring a valid email format, limiting a country field to a list, checking that a close date is in the future and restricting a spreadsheet column to whole numbers. Microsoft Excel's data validation feature, for instance, can restrict cells to a list, a number range or a date range and show an error when someone types something else.\n\nValidate on every entry path, not only the web form. Imports, API calls and integrations often bypass form rules, so repeat the important checks in the CRM or pipeline. Keep error messages specific so people can fix the value instead of entering a placeholder like \"test\" to get past the rule.",
    articles: ["/blog/crm-database-guide/", "/blog/what-is-data-quality/"],
    related: ["lead-management", "crm-software"],
    sources: [local.cellValidation]
  }),
  editorialFaq({
    id: "faq-data-integrity-spreadsheets", category: "data-integrity", subtopic: "Protecting marketing data", origin: "Authoritative documentation",
    question: "How can spreadsheets damage data integrity?",
    answer: "Spreadsheets change values silently when they guess data types. Microsoft documents that Excel removes leading zeros and converts long numbers to scientific notation, which turns a postal code like 02134 into 2134 and can round a long account number so it no longer matches its record.\n\nThe damage spreads when the edited file is re-imported into a CRM or ad platform. Import CSVs into Excel with columns set to Text rather than opening them directly, keep IDs as text everywhere, avoid round trips through spreadsheets for system-to-system transfers, and compare a few records before and after any import. The [CRM migration guide](/blog/crm-migration/) covers preparing import files.",
    articles: ["/blog/crm-migration/", "/blog/crm-database-guide/"],
    related: ["crm-software", "data-integration"],
    sources: [local.leadingZeros]
  }),
  editorialFaq({
    id: "faq-data-integrity-imports-migrations", category: "data-integrity", subtopic: "Protecting marketing data", origin: "MarTech Blog content",
    question: "How do you protect data integrity during a CRM import or migration?",
    answer: "Prepare, test small, then verify. Before loading, back up the destination, clean and deduplicate the source, map every field to a defined destination field and decide how existing records will be matched (by ID or email, never by name). Run a test import of a small, varied sample and check it record by record, including relationships such as contacts to accounts.\n\nAfter the full load, reconcile: record counts per object, totals for numeric fields, a sample of records compared side by side, and checks for orphans and duplicates. Keep the import file and the mapping as a record of what changed, so you can trace or reverse problems. The [CRM migration guide](/blog/crm-migration/) and the [CRM database guide](/blog/crm-database-guide/) cover each step.",
    articles: ["/blog/crm-migration/", "/blog/crm-database-guide/", "/blog/crm-implementation-checklist/"],
    related: ["crm-software", "data-integration"]
  }),
  editorialFaq({
    id: "faq-data-integrity-reconciliation", category: "data-integrity", subtopic: "Protecting marketing data", origin: "MarTech Blog content",
    question: "How do you reconcile data between two marketing systems?",
    answer: "Reconciliation compares the same data in two systems to confirm they agree, then explains every difference. Start by aligning definitions: a \"customer\" in the CRM and a \"user\" in analytics may count different things. Then compare counts for a fixed period, totals for amounts, and a sample of individual records by shared ID.\n\nExpect some gaps and document why they occur: consent choices that limit tracking, records filtered by sync rules, time zone cut-offs or deleted test records. Investigate differences that grow over time or appear suddenly, since those usually point to a broken sync or changed definition. The [customer data management guide](/blog/customer-data-management/) uses the example of a customer count that differs between the CRM and analytics, where the fix starts with reconciling definitions.",
    articles: ["/blog/customer-data-management/", "/blog/crm-analytics/"],
    related: ["marketing-reporting", "data-integration", "marketing-analytics"]
  }),
  editorialFaq({
    id: "faq-data-integrity-duplicate-merges", category: "data-integrity", subtopic: "Protecting marketing data", origin: "MarTech Blog content",
    question: "How do duplicate merges affect data integrity?",
    answer: "Merging duplicates can improve integrity, but a careless merge destroys information. When two records combine, the system chooses which field values survive, and associated activities, opportunities, list memberships and consent choices must move to the surviving record. A merge that keeps the wrong email address or loses an opt-out is worse than the duplicate it removed.\n\nMerge only when you have strong evidence the records are the same entity, such as a matching system ID or verified email, and route uncertain matches to a person. Define survivorship rules per field, keep an audit trail of every merge and make sure merges can be reversed or reconstructed. The [data quality guide](/blog/what-is-data-quality/) warns against merging records only to improve a duplicate score.",
    articles: ["/blog/what-is-data-quality/", "/blog/customer-identity-resolution/"],
    related: ["identity-resolution", "crm-software", "data-governance"]
  }),
  editorialFaq({
    id: "faq-data-integrity-corrections-opt-outs", category: "data-integrity", subtopic: "Protecting marketing data", origin: "MarTech Blog content",
    question: "How do you make sure corrections and opt-outs reach every system?",
    answer: "List every system that stores or acts on the field, then confirm the update path to each one. An unsubscribe recorded in the email platform may need to reach the CRM, the CDP, ad audiences and any partner list, and a corrected address may need to reach billing and support tools as well.\n\nDo not rely on the integration's success message. Test the path with a test record: change the value at the source and check that each destination shows the new value within the expected time. Set a monitor for records whose status differs between systems, and assign an owner for fixing them. The [customer data management guide](/blog/customer-data-management/) recommends checking that a correction or opt-out reaches every system that acts on the record, and testing a failure path.",
    articles: ["/blog/customer-data-management/", "/blog/what-is-consent-management/"],
    related: ["consent-management", "data-integration", "email-marketing"]
  }),
  editorialFaq({
    id: "faq-data-integrity-tracking-data", category: "data-integrity", subtopic: "Analytics and reporting data", origin: "MarTech Blog content",
    question: "How do tracking errors affect the integrity of analytics data?",
    answer: "Tracking errors write wrong data at the source, and every later report repeats it. Typical problems are a tag firing twice and doubling conversions, a tag missing from a new landing page, inconsistent UTM values that split one campaign into several, internal and bot traffic counted as visitors and a redesign that renames events without updating reports.\n\nUnlike CRM data, most analytics data cannot be corrected after collection, so prevention matters. Keep a tracking plan with event names and parameters, use a controlled list of UTM values, test tags in preview mode before publishing and annotate reports when tracking changes. The [UTM campaign tracking guide](/blog/utm-campaign-tracking-guide/) and the [tag manager guide](/blog/what-is-a-tag-manager/) cover both habits.",
    articles: ["/blog/utm-campaign-tracking-guide/", "/blog/what-is-a-tag-manager/", "/tools/bulk-utm-builder/"],
    related: ["google-analytics-4", "marketing-analytics", "marketing-attribution"]
  }),
  editorialFaq({
    id: "faq-data-integrity-raw-data", category: "data-integrity", subtopic: "Analytics and reporting data", origin: "MarTech Blog content",
    question: "Why should you keep a raw copy of marketing data before transforming it?",
    answer: "A raw, unchanged copy lets you rebuild any report when a transformation turns out to be wrong. If a currency conversion or a deduplication rule had a bug, you rerun the corrected logic on the original data instead of trying to reverse the mistake from already altered tables.\n\nIt also supports traceability. With raw data kept alongside the transformation code, an analyst can show how a dashboard number was derived, which is the point of [data lineage](/blog/what-is-data-lineage/). Store raw data in a separate layer with restricted write access, record when each load arrived, and apply the same retention and deletion rules as the rest of your customer data, since raw copies often contain personal information. The [data pipeline guide](/blog/what-is-a-data-pipeline/) covers backfills and reprocessing.",
    articles: ["/blog/what-is-data-lineage/", "/blog/what-is-a-data-pipeline/", "/blog/what-is-a-data-lake/"],
    related: ["marketing-data-engineering", "data-warehouses"]
  }),
  semrushFaq({
    id: "faq-data-integrity-ai-tools", category: "data-integrity", subtopic: "AI and data integrity",
    keyword: "how do ai tools ensure data integrity", intent: "Informational", volume: 70, difficulty: 25,
    question: "How do AI tools ensure data integrity?",
    answer: "AI tools do not ensure data integrity on their own; they help find problems that rule-based checks miss. Common uses include spotting anomalies such as a sudden drop in daily leads, suggesting likely duplicate records, standardizing messy values like job titles and flagging records that look inconsistent with their history.\n\nThe same tools can introduce errors. Generative models can produce confident but false output, which NIST's generative AI profile lists as confabulation, so an AI-suggested merge or field update needs the same controls as any other change: rules for what it may change, human review for uncertain or high-impact cases, an audit trail of every change and a way to reverse it. Keep deterministic checks, such as constraints and reconciliations, as the baseline. The [AI marketing governance guide](/blog/ai-marketing-governance-and-ethics/) covers review policies.",
    articles: ["/blog/ai-marketing-governance-and-ethics/", "/blog/what-is-data-observability/"],
    related: ["ai-marketing", "data-governance", "marketing-data-engineering"],
    sources: [sources.nistAi]
  }),
  editorialFaq({
    id: "faq-data-integrity-generative-ai-risks", category: "data-integrity", subtopic: "AI and data integrity", origin: "Authoritative documentation",
    question: "How can generative AI put marketing data integrity at risk?",
    answer: "Generative AI can create plausible but wrong data, and marketing workflows can store it as fact. A model asked to enrich a company record may invent an employee count, a summarizer may misstate a figure from a report, and an AI-written product description may claim a feature that does not exist. NIST's generative AI profile describes these risks as confabulation and information integrity.\n\nKeep AI output out of system-of-record fields unless a source is attached or a person has checked it. Label AI-generated values so they can be found and reviewed later, restrict which fields AI tools can write and sample their output regularly against trusted sources. The [AI content marketing guide](/blog/ai-content-marketing/) describes review steps for AI-assisted content.",
    articles: ["/blog/ai-content-marketing/", "/blog/ai-marketing-governance-and-ethics/"],
    related: ["ai-marketing", "data-governance"],
    sources: [sources.nistAi]
  }),
  editorialFaq({
    id: "faq-data-integrity-ai-record-updates", category: "data-integrity", subtopic: "AI and data integrity", origin: "MarTech Blog content",
    question: "Should AI tools be allowed to update CRM records automatically?",
    answer: "Allow automatic updates only for low-risk, easily reversible changes with clear rules, and route everything else to review. Standardizing a state abbreviation or formatting a phone number is low risk. Merging records, changing an owner, editing consent status or overwriting a value a person entered carry real consequences and need approval.\n\nWhatever you allow, give the AI tool its own integration user with narrow permissions so its changes are visible in field history, log the reason or source for each change and monitor the volume of updates for sudden spikes. Pilot on a sandbox or a small segment first and compare results with a human reviewer. The [AI marketing governance guide](/blog/ai-marketing-governance-and-ethics/) and the [agentic AI guide](/blog/agentic-ai-in-marketing/) discuss setting these boundaries.",
    articles: ["/blog/ai-marketing-governance-and-ethics/", "/blog/agentic-ai-in-marketing/"],
    related: ["ai-marketing", "crm-software"]
  }),
  editorialFaq({
    id: "faq-data-integrity-incident-response", category: "data-integrity", subtopic: "Governance and responsibility", origin: "MarTech Blog content",
    question: "What should you do when you find a data integrity problem?",
    answer: "First contain it: pause the sync, workflow or import that is writing bad data so the damage stops growing. Then measure the scope (which records, fields, systems and dates are affected) using field history, logs and reconciliation reports, and tell the owners of downstream reports and campaigns so they do not act on the bad data.\n\nFix the cause before the data. Correct the mapping, rule or script, then repair records from a backup, the source system or the audit trail, and verify the repair with the same checks that found the problem. Finally, record what happened and add a test or alert that would catch it earlier next time. The [data observability guide](/blog/what-is-data-observability/) covers detection, and the [data pipeline guide](/blog/what-is-a-data-pipeline/) covers recovery.",
    articles: ["/blog/what-is-data-observability/", "/blog/what-is-a-data-pipeline/"],
    related: ["marketing-data-engineering", "data-governance"]
  }),
  editorialFaq({
    id: "faq-data-integrity-cloud-responsibility", category: "data-integrity", subtopic: "Governance and responsibility", origin: "Authoritative documentation",
    question: "Who is responsible for data integrity in cloud and SaaS tools?",
    answer: "Responsibility is shared, but the division depends on the service. AWS describes its own model as shared responsibility: AWS manages the underlying cloud infrastructure, while customers are responsible for how they configure and use the services they select. That is not a universal contract for every SaaS product.\n\nFor a marketing team, check each vendor's terms and recovery documentation, and define who owns business-data validation, field rules, access, integration mappings and restore testing. A vendor may provide backups or recovery controls, but your team still needs to understand their scope and limitations. Assign an internal owner for each system's data, as the [data governance guide](/blog/what-is-data-governance/) recommends.",
    articles: ["/blog/what-is-data-governance/", "/blog/martech-vendor-evaluation/"],
    related: ["data-governance", "marketing-technology"],
    sources: [local.sharedResponsibility, sources.awsIntegrity]
  })
];

export default faqs;
