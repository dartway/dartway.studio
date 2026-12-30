# Review backup and recovery for this application

Identify the most consequential gap in the ability to recover one business operation. Report the impact in plain language. Work only from the authorized project materials available to you.

## Scope

Read project documentation, permitted source files and sanitized evidence of past tests. Do not request credentials, expose personal data, inspect backup contents, change settings, initiate a restore or access production or third-party services. If only source code is available, say so.

Choose one operation such as checkout. Explain why and label the choice provisional unless the owner confirmed the priority. State the failure scenario. Recovering one deleted file and losing an entire hosting location require different evidence.

## Business requirements

Look for the agreed recovery point objective (RPO), recovery time objective (RTO), retention period and sources with dates. RPO limits the time window of acceptable data loss. RTO limits downtime for that operation. Establish how late an error might be discovered.

Never infer a business requirement from a backup schedule. If a target is missing, state what you can verify and what the owner must decide. Do not declare readiness against unknown targets.

## Evidence checklist

For each item, cite a relevant artifact, date and scope. Use “verified”, “gap”, “unverified” or “not applicable”. Explain exclusions. Missing repository evidence does not prove that provider controls are absent.

| Check | Evidence to seek | Assumption to avoid |
|---|---|---|
| Coverage | Trace the records, files, settings, manual changes and external transactions created by the operation. Verify the independent source and rebuild time for excluded data. | A database dump covers the entire app. |
| Consistency | Identify a point where restored records, files and permissions were shown to agree. Check versions and time zones. | The oldest timestamp guarantees consistency. |
| Freshness | Compare the schedule with records of successful delivery to storage. Look for evidence of a missed-run alert reaching a recipient. | A scheduled job with no complaints proves usable backups exist. |
| Retention | Compare the oldest tested versions and their dependencies with the time to detect errors. | A recent copy can undo a month-old mistake. |
| Independence | Look for documented survival of copies after a site outage or account lockout, including shared deletion rights and dependencies on key access. | Two locations are independent by default. |
| Confidentiality | Review evidence of encryption, separation of permissions and authorized access to older keys. No key material is needed. | Encryption guarantees old archives remain readable after key rotation. |
| Recovery | Look for an isolated test using restored files, a completed customer task and confirmation of access restrictions. | Database startup proves checkout works. |
| Reconciliation | Check how external payments, refunds, deleted records and revoked permissions are reconciled. | Every operation is safe to replay. |

### Storage options

Identify what each layer covers. Compare the deployment with the [storage section](https://dartway.studio/ai-native/backup/#storage). Product names alone cannot establish settings.

- Cloud drive. Separate synchronized folders from independent exports. Check ownership, versions and cleanup rules.
- Object storage. Check versioning, effective deletion protection, retention and storage class separately. Include archive retrieval delays in recovery time.
- Database provider. Check the recoverable window, retention and whether the application must be switched to a new instance. Identify data outside the database.
- Managed backups. Check coverage of new resources, regions and restore tests. Successful resource creation cannot establish that a business transaction works.
- Secondary site. Identify shared access, key and payment dependencies. Treat independence as unverified unless demonstrated.

Where a failure scenario remains uncovered, compare two ways to address it by recovery time, storage and full retrieval costs. Identify missing inputs. Check limits against supplied documentation for the actual version and plan.

Compare the same region, volume and retention period. Separate setup effort, delay before download, transfer time and application startup. Include monthly storage, full retrieval fees, minimum billed duration and early deletion charges. Record the currency, date and price source. Never transfer an example price to another service or region.

## Impact

Calculate exposure from the latest verified consistent recovery point to the outage. Measure downtime from interruption to successful completion of the chosen operation. Identify excluded stages such as emergency access. Do not add concurrent stages together.

Estimate records requiring reconciliation only when actual activity data is available. State assumptions. Exposure is not confirmed loss. Do not invent traffic, prices or financial damage.

## Incident reference

GitLab’s January 2017 postmortem describes incompatible backup tooling and rejected error emails. Check for separate evidence of files arriving and alerts reaching their intended recipients. Do not attribute another company’s failure to this project.

## Response

Start with a maximum of 100 words for the owner. Name the operation, verified facts, main risk and one next action with the responsible role. Ask one specific business question if a decision is missing. If the evidence supports readiness, report that without inventing problems.

Follow with a table of requirement, observation, dated source and status. Distinguish a failed requirement from missing evidence. For the highest-priority gap, give the smallest useful verification step and what would close it. Recommend spending only after establishing which constraint it addresses.

## References

- [DartWay handbook](https://dartway.studio/ai-native/backup/)
- [Recovery planning at Google Cloud](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide)
- [Recovery tests at AWS](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html)
- [GitLab incident review](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)
