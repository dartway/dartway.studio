---
layout: ../../components/handbook/Chapter.astro
title: Backup and recovery
description: How to choose a backup schedule for your application, set recovery targets, check that restores work and decide which safeguards are worth the cost.
group: Infrastructure
minutes: 10
sectionIds: [recovery-targets, backup-scope, retention, storage, security, verification, restore-testing, costs]
lang: en
---

A backup preserves an earlier version of your data so you can recover from a system failure, an accidental change or a deletion. As the business owner, you decide how much recent work you can afford to lose and how long you can operate without each part of the application.

An online store might need checkout back within an hour, while changes to the product catalog can wait until morning. Those priorities shape the budget. Restoring every feature as quickly as checkout usually costs more.

<div class="jump" id="recovery-targets"></div>

## Data loss and downtime

Before choosing storage, agree on two targets with your technical team. Use them to compare options and check the results of recovery tests. [Google Cloud’s disaster recovery planning guide](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide)

<table>
<thead><tr><th scope="col">Target</th><th scope="col">Business decision</th><th scope="col">What the team measures</th></tr></thead>
<tbody>
<tr><th scope="row">Recovery point objective (RPO)</th><td data-label="Business decision">How much recent work can you afford to lose, measured in time?</td><td data-label="What the team measures">The gap between the failure and the latest point to which all related data can be restored consistently.</td></tr>
<tr><th scope="row">Recovery time objective (RTO)</th><td data-label="Business decision">How long can a particular task remain unavailable?</td><td data-label="What the team measures">The time from the interruption until someone can complete that task again.</td></tr>
</tbody>
</table>

**Backup frequency tells you little about recovery speed.** Saving data every 15 minutes can still leave you with hours of downtime. If your RPO is 15 minutes, just one missed backup on that schedule can put you over the limit. Allow time for delays, verification and a retry.

**Choosing a tolerable gap.** Start with the number of orders in your busiest hour. Identify which details you can recover from other systems and how long it takes to check a single order. A payment processor may confirm the amount charged but have no record of the items purchased or the shipping address.

<figure id="orders"><figcaption>How many orders might need checking?</figcaption>
<div class="note">Illustrative example · 120 orders per hour</div>
<div class="row axis"><span>Backup age</span><span></span><span>Orders</span></div>
<div class="row"><span>5 minutes</span><i aria-hidden="true"><em style="width:8.3333%"></em></i><strong>10</strong></div>
<div class="row"><span>15 minutes</span><i aria-hidden="true"><em style="width:25%"></em></i><strong>30</strong></div>
<div class="row"><span>30 minutes</span><i aria-hidden="true"><em style="width:50%"></em></i><strong>60</strong></div>
<div class="row"><span>60 minutes</span><i aria-hidden="true"><em style="width:100%"></em></i><strong>120</strong></div>
<div class="under">Reducing the gap from 15 minutes to 5 cuts the number of orders to check from 30 to 10.</div>
</figure>

The example assumes orders arrive at a steady rate. It estimates how many orders may need checking. Actual losses depend on what other records survive.

If each manual check takes two minutes, **checking 30 orders takes one person an hour**. The same gap costs much less if the warehouse records every order independently and the systems can reconcile them automatically. If the app holds the only record of shipping addresses and order details, even a manual check may be impossible.

If the business cannot lose a single confirmed transaction, periodic backups alone are insufficient. The team needs an independent record of transactions and a way to reconcile them after recovery. A very short downtime target may also require a standby system ready to take over. Both requirements affect operating costs.

<div class="jump" id="backup-scope"></div>

## What to back up

For each type of data, identify the original source, whether the team can recreate it, who is responsible for it and how to check that nothing is missing. You can exclude data you can reliably rebuild within the recovery deadline. [AWS guidance on choosing what to back up](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp01.html)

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

**Related data needs a common recovery point.** A midnight database backup can refer to documents uploaded after the evening file backup. The reverse can happen after a deletion. An older database may refer to files that have since disappeared from active storage. Keep the file versions needed to match the database at the points you plan to restore. [Australian Cyber Security Centre guidance on synchronized backups](https://www.cyber.gov.au/ism/2026-12/guidelines-for-system-management)

For example, a store can reload its catalog from an inventory system if it contains every required field and the import finishes in time. Product descriptions and photos added only on the website need separate protection.

Whenever the team adds a service or a new type of data, review the backup inventory. An export of every known data source can succeed while missing a new storage location entirely.

<div class="jump" id="retention"></div>

## Backup frequency and retention

Frequency determines the gap between snapshots. Retention determines how far back you can go. Base retention on how long a mistake could go unnoticed.

A commission calculation error may only become visible at month-end. With seven days of history, even hourly backups cannot take you back to the original figures from the first week of the month.

A common approach combines several schedules. Frequent snapshots or a transaction log cover recent changes. Daily and monthly copies preserve older versions at a lower cost. For each tier, record how long you keep the data, which points in time you can recover and how long retrieval takes.

When backups contain only changes since the previous copy, recovery may depend on an entire chain starting with a full backup. Losing one link can make later changes unusable. Include older recovery points in tests, especially after automatic cleanup runs.

Agree on how to retire old backups. Factor in storage costs, personal data retention requirements and contractual commitments. After restoring an older version, account for records deleted since that date, payments refunded and permissions revoked.

<div class="jump" id="storage"></div>

## Independent copies and storage locations

The **3-2-1 rule** is a useful starting point. Keep three copies of the data, including the live version, across two types of storage, with one copy off site. Keep at least one backup offline or protected against changes and deletion throughout its retention period. [Microsoft’s backup and isolation strategy](https://learn.microsoft.com/en-us/azure/backup/azure-backup-3-2-1-1-0-strategy)

Assess the arrangement by identifying which events could take every copy out of reach at once.

<table>
<thead><tr><th scope="col">Risk</th><th scope="col">What needs to survive</th></tr></thead>
<tbody>
<tr><th scope="row">Disk or server failure</th><td data-label="What needs to survive">A copy stored outside the failed hardware.</td></tr>
<tr><th scope="row">Site outage</th><td data-label="What needs to survive">The data and the ability to run the application at another location.</td></tr>
<tr><th scope="row">Account suspension or provider outage</th><td data-label="What needs to survive">An independent way to retrieve backups, keys and the resources needed to start the app. This may justify using a second provider.</td></tr>
<tr><th scope="row">Administrator error or a compromised account</th><td data-label="What needs to survive">At least one version that the affected account cannot delete or overwrite.</td></tr>
</tbody>
</table>

A second provider reduces dependence on the first only if access, billing and keys can also operate independently. Check how long it would take to transfer the data back and how much the provider charges for that transfer.

**Synchronization can spread a deletion.** A synchronized folder or a continuously updated database replica can copy a mistake almost immediately. To undo the mistake, you need a version from before it happened.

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

Routine checks catch missed backups, establish whether an archive is usable and confirm that it can bring the application back into service. AWS covers both [automated backups](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp03.html) and [periodic recovery tests](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html).

<table>
<thead><tr><th scope="col">When</th><th scope="col">What the team checks</th><th scope="col">Evidence to expect</th></tr></thead>
<tbody>
<tr><th scope="row">After each backup</th><td data-label="What the team checks">Completeness, delivery to the intended locations, file integrity and which backup run produced the files.</td><td data-label="Evidence to expect">Which data each location holds and the point in time it represents.</td></tr>
<tr><th scope="row">Independently of the backup schedule</th><td data-label="What the team checks">The age of the last usable copy, missed runs, gaps and unexpected changes in size.</td><td data-label="Evidence to expect">An alert to the responsible person early enough to act before the agreed limit is exceeded.</td></tr>
<tr><th scope="row">At scheduled intervals</th><td data-label="What the team checks">Reading and decrypting recent and older copies, restoring separately, starting the app and completing essential tasks.</td><td data-label="Evidence to expect">Time to recover, how far back recovery worked and which functions remained untested.</td></tr>
<tr><th scope="row">After significant changes</th><td data-label="What the team checks">New storage locations, database changes, new keys, a provider migration or a team handover.</td><td data-label="Evidence to expect">Confirmation that the team can restore the updated set of backups with the access it has today.</td></tr>
</tbody>
</table>

Agree on a schedule for critical operations. One starting point for discussion is a monthly sample restore, a full exercise every quarter and another after an infrastructure change. Fast-changing systems and tight downtime targets may justify more frequent testing.

A backup job that never starts may never send a failure notice. An independent check needs to detect the missing result.

Comparing files can confirm that the archive matches its source. To check that the source included everything, compare it with the application’s data inventory. Matching file counts alone cannot establish that every required document is available.

<div class="jump" id="restore-testing"></div>

## Testing a restore

Run the exercise in an isolated environment. The restored application must use its own recovered data. If it still loads documents from live storage, opening a document tells you little about the backup.

Test the critical tasks you agreed on in advance. For a subscription service, that might mean signing in, checking a subscriber’s entitlement, opening a paid lesson and saving progress. Also confirm that someone without a subscription cannot open the lesson.

Reconcile records with external services. A payment confirmed just before the database failed may be missing from the restored copy. The recovery process must identify missing transactions and prevent charges or other actions from happening twice.

**Measure downtime from the interruption until a customer can complete the task again.** Include detection, gaining access, restoring data and checking the feature. Specify which stages were timed if the test covered only part of the process.

<figure id="downtime"><figcaption>Where 70 minutes of downtime went</figcaption>
<div class="note">Illustrative example · Downtime target of 60 minutes</div>
<div class="stack" aria-hidden="true"><span class="c0" style="flex:10">10</span><span class="c1" style="flex:30">30</span><span class="c2" style="flex:20">20</span><span class="c3" style="flex:10">10</span></div>
<div class="keys">
<div><i class="c0" aria-hidden="true"></i>Detected the outage <strong>10 min</strong></div>
<div><i class="c1" aria-hidden="true"></i>Gained access to the backup site <strong>30 min</strong></div>
<div><i class="c2" aria-hidden="true"></i>Restored the data <strong>20 min</strong></div>
<div><i class="c3" aria-hidden="true"></i>Verified checkout <strong>10 min</strong></div></div>
<div class="under">Of the 70 minutes, 30 went to gaining access and 20 to restoring data.</div>
</figure>

In this example, the stages happen one after another. The store resumed taking orders 10 minutes past the agreed deadline.

Gaining access took the longest. If arranging and testing permissions in advance cuts that step from 30 minutes to 10, total downtime drops to **50 minutes**. By comparison, even doubling the speed of the data restore brings the total to exactly 60 minutes, leaving no margin. Test both assumptions in the next exercise.

<div class="jump" id="costs"></div>

## Costs and responsibilities

**The cost of protection includes recurring fees and recovery expenses.** Budget for storing versions, maintaining standby capacity and running regular tests. During recovery you may also pay for data transfers, temporary servers, technical staff and transaction reconciliation. Retrieving data from a lower-cost archive can take hours. Check retrieval time before choosing a plan. [AWS guidance on storage and recovery costs](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp01.html)

<table>
<thead><tr><th scope="col">Business need</th><th scope="col">What drives cost</th><th scope="col">Where you can save</th></tr></thead>
<tbody>
<tr><th scope="row">Preserve recent changes</th><td data-label="What drives cost">More frequent writes, version history and checks for missed backups.</td><td data-label="Where you can save">Protect orders and payments separately. Back up reproducible information less often if you can rebuild it quickly.</td></tr>
<tr><th scope="row">Resume service quickly</th><td data-label="What drives cost">A standby environment, staff availability and regular recovery exercises.</td><td data-label="Where you can save">Restore checkout first. Reports can wait if sales can continue without them.</td></tr>
<tr><th scope="row">Correct errors discovered months later</th><td data-label="What drives cost">Storing older versions and keeping them readable.</td><td data-label="Where you can save">Move older copies to lower-cost storage if you can wait for retrieval.</td></tr>
</tbody>
</table>

Before paying for an upgrade, compare both options against the same business task. Estimate the minutes of downtime saved, the number of records that would no longer need manual checks and the risks that remain. Include your commitments to customers and the consequences of permanent data loss.

The business sets priorities, loss limits and the budget. The technical team maintains backup coverage, runs the agreed checks and fixes problems. If several providers are involved, name one person to coordinate recovery across the entire product.

Include the following points in your service agreement.

- **Scope.** Which data and services are covered, which originals the business retains and which information cannot be recreated.
- **Timing.** Loss and downtime limits for each function, backup schedules, retention periods, test frequency and response times for missed backups.
- **Ownership.** Who controls accounts, billing, keys and the transfer of data to a new team.
- **Costs.** What the monthly fee covers and who pays for storage, transfers, test runs and incident response.
- **Reporting.** Who receives alerts, who covers absences and who verifies that the team has fixed an issue by repeating the test.

Product owners should receive a short summary for each critical operation. The team compares actual results with the agreed targets and identifies who will address each gap and by when.

**The clearest evidence of readiness** is a successful restore of critical functions from an independent copy, with measured results that meet both the data loss and downtime targets.
