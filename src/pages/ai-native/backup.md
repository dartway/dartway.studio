---
layout: ../../components/handbook/Chapter.astro
title: Backup and recovery
description: How to choose a backup schedule for your application, set recovery targets, check that restores work and decide which safeguards are worth the cost.
group: Infrastructure
minutes: 8
sectionIds: [recovery-targets, backup-scope, retention, storage, security, verification, restore-testing, common-mistakes, costs]
lang: en
---

<div class="brief">
<strong class="brief-label">Quick summary · 1 min</strong>
<p>For an online store, recovery means a customer can place an order with the right price, stock level and payment status. Restoring the database is just one step.</p>
<dl>
<dt>Set priorities</dt><dd>Decide how much recent work you can lose and how long each feature can be unavailable. Checkout may need to return well before catalog editing.</dd>
<dt>Check independence</dt><dd>Can the team retrieve a copy, its files and the decryption keys if the main account is locked?</dd>
<dt>Ask the team</dt><dd>“When did you last restore the store from a backup and complete a test order? Which payments would we need to reconcile manually?”</dd>
</dl>
<div class="brief-actions">
<a class="continue" href="#recovery-targets">Full guide ↓</a>
<button type="button" data-review data-done="Instructions copied" data-fallback="Open instructions" hidden>Copy instructions for AI</button>
<a class="download" href="./review.md" download="dartway-backup-review-en.md">Download Markdown</a>
</div>
</div>

<div class="jump" id="recovery-targets"></div>

## Data loss and downtime

Set two independent targets for each operation. [Google Cloud recovery planning](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide)

<table>
<thead><tr><th scope="col">Target</th><th scope="col">Business decision</th><th scope="col">What the team measures</th></tr></thead>
<tbody>
<tr><th scope="row">Recovery point objective (RPO)</th><td data-label="Business decision">How much recent work can you afford to lose, measured in time?</td><td data-label="What the team measures">The gap between the failure and the latest point to which all related data can be restored consistently.</td></tr>
<tr><th scope="row">Recovery time objective (RTO)</th><td data-label="Business decision">How long can a particular task remain unavailable?</td><td data-label="What the team measures">The time from the interruption until someone can complete that task again.</td></tr>
</tbody>
</table>

With a 15-minute RPO, a backup every 15 minutes leaves no room for a delayed run or a retry. Recovery speed also depends on access, data volume and whether a standby environment is ready.

**The cost of losing a record depends on what survives elsewhere.** A payment processor can confirm a charge but may lack the items ordered and the delivery address. If every confirmed order must survive, the team needs an independent transaction record and a way to reconcile it after recovery.

<div class="jump" id="backup-scope"></div>

## What to back up

Identify who owns each source and how long it takes to recreate the data. Keep a separate copy if rebuilding from the original takes longer than the business can wait. [AWS guidance on backup coverage](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp01.html)

<table>
<thead><tr><th scope="col">Asset</th><th scope="col">What to account for</th></tr></thead>
<tbody>
<tr><th scope="row">Database</th><td data-label="What to account for">Orders, access rights, subscriptions, change history, manual corrections and links between records.</td></tr>
<tr><th scope="row">Files</th><td data-label="What to account for">Original documents, photos, videos and attachments. A database entry cannot replace a missing file.</td></tr>
<tr><th scope="row">Application and settings</th><td data-label="What to account for">A compatible version of the application, database structure, server configuration, scheduled tasks and integration settings.</td></tr>
<tr><th scope="row">External services</th><td data-label="What to account for">Which records each provider keeps, for how long, and whether you can export them and bring them back into the application.</td></tr>
<tr><th scope="row">Access and keys</th><td data-label="What to account for">How authorized staff will regain access to storage and encrypted data. Keep secrets separate from general documentation.</td></tr>
</tbody>
</table>

**Related copies must agree.** A midnight database can refer to a file uploaded after the evening export. Live storage may no longer contain a document that an older database references. Verify that documents open from the restored set for the chosen date. [Australian Cyber Security Centre](https://www.cyber.gov.au/ism/2026-12/guidelines-for-system-management)

Review coverage when a storage location changes. For example, a store may reload products from an inventory system but still need separate protection for photos uploaded only to the website.

<div class="jump" id="retention"></div>

## Backup frequency and retention

Base retention on how late an error might surface. A commission error discovered at month-end may fall outside a week of history, even with hourly backups.

Frequent copies or transaction logs cover recent activity. Daily or monthly versions can preserve older history. If recovery depends on a chain of changes, verify that the remaining versions still work after cleanup.

Align retention with contracts and data handling requirements. After a restore, account for subsequent deletions, refunds and revoked permissions.

**Point-in-time recovery (PITR).** PostgreSQL can replay a continuous sequence of write-ahead logs (WAL) from a base backup to a point just before a mistake. A gap in the required sequence limits recovery. User uploads and server configuration changes fall outside that log. [PostgreSQL documentation](https://www.postgresql.org/docs/current/continuous-archiving.html)

<div class="jump" id="storage"></div>

## Where to store backups

For an occasional export, ease of use matters. A live database may need recovery to a precise moment. For a multi-year archive, compare storage fees and retrieval delays.

Setup effort is an editorial estimate for a small team. “Immediate” means a download can begin without an archive retrieval step. Measure time to restart the application separately.

<table class="storage-options">
<thead><tr><th scope="col">Option</th><th scope="col">Setup effort</th><th scope="col">Data access</th><th scope="col">Storage price</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="https://one.google.com/about/plans">Google Drive</a><small>Cloud drive</small></th><td data-label="Setup effort"><strong>Low</strong><small>Upload an existing export</small></td><td data-label="Data access">Immediate</td><td data-label="Storage price">Part of the plan. Up to 15 GB free across the Google account</td></tr>
<tr><th scope="row"><a href="https://aws.amazon.com/rds/faqs/">Amazon RDS</a><small>Database backups</small></th><td data-label="Setup effort"><strong>Low</strong><small>Existing RDS database</small></td><td data-label="Data access">After a new instance is created</td><td data-label="Storage price">Included up to the account’s total provisioned RDS database storage in that region</td></tr>
<tr><th scope="row"><a href="https://aws.amazon.com/s3/pricing/">S3 Standard</a><small>Object storage</small></th><td data-label="Setup effort"><strong>Moderate</strong><small>Configure exports and versioning</small></td><td data-label="Data access">Immediate</td><td data-label="Storage price">$23 per 1,000 GB per month</td></tr>
<tr><th scope="row"><a href="https://aws.amazon.com/s3/pricing/">S3 Deep Archive</a><small>Cold storage</small></th><td data-label="Setup effort"><strong>Moderate</strong><small>Define transition and retention rules</small></td><td data-label="Data access">Typically within 12 hours with standard retrieval</td><td data-label="Storage price">$0.99 per 1,000 GB per month, 180-day minimum</td></tr>
<tr><th scope="row"><a href="https://www.backblaze.com/cloud-storage/pricing">Backblaze B2</a><small>Second provider</small></th><td data-label="Setup effort"><strong>Moderate</strong><small>Separate access and copying</small></td><td data-label="Data access">Immediate for regular objects</td><td data-label="Storage price">$6.95 per TB per 30 days on B2 Cloud Storage</td></tr>
<tr><th scope="row"><a href="https://aws.amazon.com/backup/pricing/">AWS Backup</a><small>Managed service</small></th><td data-label="Setup effort"><strong>Moderate</strong><small>Plans, resources and permissions</small></td><td data-label="Data access">Varies by resource and backup tier</td><td data-label="Storage price">Resource-specific. For instance, $50 per 1,000 GB per month for warm EFS backups</td></tr>
</tbody>
</table>

<div class="jump" id="cold-storage"></div>

AWS figures are in US dollars for Northern Virginia as of December 30, 2026. EFS is Amazon’s file system. Its backup rate does not apply to databases or S3 objects.

### How much cold storage saves

For 1,000 GB in S3, **Deep Archive cuts monthly storage costs by about 96% compared with Standard**. The difference matters most when you keep years of copies and rarely retrieve them.

<table class="storage-prices">
<thead><tr><th scope="col">S3 class</th><th scope="col">Monthly storage</th><th scope="col">Retrieval time</th><th scope="col">Retrieving 1,000 GB</th></tr></thead>
<tbody>
<tr><th scope="row">Standard</th><td data-label="Monthly storage">$23</td><td data-label="Retrieval time">Immediate</td><td data-label="Retrieving 1,000 GB">No retrieval fee</td></tr>
<tr><th scope="row">Glacier Flexible Retrieval</th><td data-label="Monthly storage">$3.60</td><td data-label="Retrieval time">Typically 3–5 hours</td><td data-label="Retrieving 1,000 GB">$10</td></tr>
<tr><th scope="row">Glacier Deep Archive</th><td data-label="Monthly storage">$0.99</td><td data-label="Retrieval time">Typically within 12 hours</td><td data-label="Retrieving 1,000 GB">$20</td></tr>
</tbody>
</table>

The example uses 1,000 GB and standard retrieval. Requests, temporary copies and applicable transfer charges are extra. Flexible Retrieval has a 90-day minimum storage charge and Deep Archive a 180-day minimum. Deleting objects early incurs a charge for the remaining period. [Regional S3 price list](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/us-east-1/index.json) · [Storage terms](https://aws.amazon.com/s3/pricing/) · [Retrieval options](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html)

**Decision rule.** If checkout must return within an hour, keep the latest usable copy immediately accessible. For monthly snapshots retained for years that can wait until the next day, consider Deep Archive.

### Service limitations

- **Google Drive.** An unpinned version of an uploaded file may disappear after 30 days or 100 newer versions. Native Google Docs use a separate version history. [Google’s version policy](https://support.google.com/drive/answer/2409045?hl=en)
- **Amazon RDS.** Automated backups for an instance have a [35-day retention limit](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html). Point-in-time recovery [creates a new instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html). Allow time to reconnect the application and reconcile subsequent transactions.
- **AWS Backup.** Confirm that the plan covers new resources and that the region supports [restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html) for them.
- **Second provider.** Verify access to the archive and keys if the primary account is locked. Identify where the application would run and how long a transfer would take. [B2 version protection](https://www.backblaze.com/docs/cloud-storage-object-lock)

**Combining options.** A store using RDS and S3 could keep fast database recovery with the provider, version its attachments and keep a protected copy beyond the production account’s control. To recover a particular date, the team needs a reliable link between each database record and the correct file version. Test recovery without access to the originals.

**Protection from deletion.** Versioning preserves earlier contents. An account with permission to permanently delete versions can still erase that history. In S3 Object Lock governance mode, authorized users can bypass retention. In compliance mode, even the account administrator cannot shorten the protection period on a locked version. An excessively long period can commit you to years of storage costs. [S3 Object Lock modes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) · [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html)


**Independence.** The 3-2-1 guideline calls for three copies including live data, two storage types and one off-site copy. To protect against losing the main account, verify independent access to the backup account, keys and billing. [Microsoft backup strategy](https://learn.microsoft.com/en-us/azure/backup/azure-backup-3-2-1-1-0-strategy)

<div class="jump" id="security"></div>

## Encryption and access control

Backups contain the same sensitive data as the live application and often include several years or months of history. Encrypt copies in transit and at rest, including external storage and temporary exports. [AWS guidance on protecting backups](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp02.html)

Encryption protects the contents if someone obtains an archive. Access restrictions and versions that cannot be changed protect against deletion. Both safeguards matter.

- **Separate permissions.** Creating, reading, restoring and deleting backups require different privileges. A service that writes new copies rarely needs the power to erase the entire history.
- **Company control.** Use multi-factor authentication, activity logs and an emergency access process for critical accounts. Employees leaving or a supplier change should never lock the company out of its data.
- **Key recovery.** Losing the only decryption key can make the entire archive unreadable. After changing keys, verify that older backups remain readable until they expire. [AWS guidance on deleting encryption keys](https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html)
- **Safe testing.** Restrict who can see restored data. Prevent real charges and customer notifications. Remove temporary copies after the test under the agreed policy.

<div class="jump" id="verification"></div>

## Routine checks

Schedule checks for both [backup creation](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp03.html) and [data recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html).

<table>
<thead><tr><th scope="col">When</th><th scope="col">What the team checks</th><th scope="col">Evidence to expect</th></tr></thead>
<tbody>
<tr><th scope="row">After each backup</th><td data-label="What the team checks">Completeness, delivery to the intended locations, file integrity and which backup run produced the files.</td><td data-label="Evidence to expect">Which data each location holds and the point in time it represents.</td></tr>
<tr><th scope="row">Independently of the backup schedule</th><td data-label="What the team checks">The age of the last usable copy, missed runs, gaps and unexpected changes in size.</td><td data-label="Evidence to expect">An alert to the responsible person early enough to act before the agreed limit is exceeded.</td></tr>
<tr><th scope="row">At scheduled intervals</th><td data-label="What the team checks">Reading and decrypting recent and older copies, restoring separately, starting the app and completing essential tasks.</td><td data-label="Evidence to expect">Time to recover, how far back recovery worked and which functions remained untested.</td></tr>
<tr><th scope="row">After significant changes</th><td data-label="What the team checks">New storage locations, database changes, new keys, a provider migration or a team handover.</td><td data-label="Evidence to expect">Confirmation that the team can restore the updated set of backups with the access it has today.</td></tr>
</tbody>
</table>

Test frequency depends on downtime tolerance and the pace of change. After key rotation, new storage or a provider migration, test recovery before the next routine review.

<div class="jump" id="restore-testing"></div>

## Testing a restore

Each test establishes only what the team actually exercised.

<table>
<thead><tr><th scope="col">Test result</th><th scope="col">What remains unknown</th></tr></thead>
<tbody>
<tr><th scope="row">The database started</th><td data-label="What remains unknown">Whether files, settings, permissions and subscriptions still match</td></tr>
<tr><th scope="row">A user opened a document</th><td data-label="What remains unknown">Whether it came from restored storage or a live server</td></tr>
<tr><th scope="row">A test order succeeded</th><td data-label="What remains unknown">How to reconcile real charges missing from the recovered database</td></tr>
<tr><th scope="row">The app started on a ready server</th><td data-label="What remains unknown">How long it takes to obtain access and prepare a replacement environment</td></tr>
</tbody>
</table>

In an isolated test, verify both permitted and restricted actions. A subscriber should be able to open a paid lesson and save progress. Someone without a subscription should be denied access. Disable real charges and notifications.

Measure downtime from the interruption until a customer can complete the operation again. List any stages the team skipped during testing.

<div class="jump" id="common-mistakes"></div>

## Common backup mistakes

### Counting a database replica as a backup

A replica can keep the service running after a server failure, but an accidental deletion can reach it within seconds. Check whether the team can retrieve the deleted record as it stood before the mistake, once both databases have changed.

### Monitoring the job and overlooking the destination

In 2017, GitLab found that the bucket for its daily database exports was empty. A version mismatch caused the export to fail, and the mail server rejected the alerts. [GitLab incident review](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)

Check the age of the latest usable backup at the destination and confirm that a test alert reached its recipient. A job that never starts cannot report its own failure.

### Relying on one administrator for both copies

Even with two providers, a single corporate login can control access to both accounts and the decryption key. Establish who could retrieve and decrypt the archive if that login were locked.

### Backing up the old storage location after a migration

The job keeps succeeding while new contracts and photos go unprotected. Pick a document uploaded after the migration and ask the team to demonstrate a restore without access to the original.

### Rolling back the entire database to recover one record

Restoring a morning snapshot can erase afternoon orders while their payments remain at the bank. For a targeted repair, first assess whether the team can [restore a separate database](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html), retrieve the affected records and their relationships, and preserve later changes.

### Estimating recovery time from a small sample

Opening a few files proves those files are readable. To estimate downtime, time a recovery at a scale comparable to production, including archive retrieval, transfer, startup and application checks. [AWS guidance on recovery tests](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html)

<div class="jump" id="costs"></div>

## Costs and responsibilities

**The cost of protection includes recurring fees and recovery expenses.** Budget for storing versions, maintaining standby capacity and running regular tests. During recovery you may also pay for data transfers, temporary servers, technical staff and transaction reconciliation. Retrieving data from a lower-cost archive can take hours. Check retrieval time before choosing a plan. [AWS guidance on storage and recovery costs](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp01.html)

Ask for two estimates. A normal month includes stored versions, requests and regional copies. A full restore can add archival retrieval fees, outbound transfer, temporary compute and reconciliation work. [S3 pricing](https://aws.amazon.com/s3/pricing/) · [AWS Backup pricing](https://aws.amazon.com/backup/pricing/)

<table>
<thead><tr><th scope="col">Business need</th><th scope="col">What drives cost</th><th scope="col">Where you can save</th></tr></thead>
<tbody>
<tr><th scope="row">Preserve recent changes</th><td data-label="What drives cost">More frequent writes, version history and checks for missed backups.</td><td data-label="Where you can save">Protect orders and payments separately. Back up reproducible information less often if you can rebuild it quickly.</td></tr>
<tr><th scope="row">Resume service quickly</th><td data-label="What drives cost">A standby environment, staff availability and regular recovery exercises.</td><td data-label="Where you can save">Restore checkout first. Reports can wait if sales can continue without them.</td></tr>
<tr><th scope="row">Correct errors discovered months later</th><td data-label="What drives cost">Storing older versions and keeping them readable.</td><td data-label="Where you can save">Move older copies to lower-cost storage if you can wait for retrieval.</td></tr>
</tbody>
</table>

The service agreement should specify coverage, targets for each operation, retention and test frequency. Name who controls accounts and keys, who receives alerts and who pays for incident response. If multiple providers are involved, give one person responsibility for coordinating recovery.

**The clearest evidence of readiness** is a successful restore of critical functions from an independent copy, with measured results that meet both the data loss and downtime targets.
