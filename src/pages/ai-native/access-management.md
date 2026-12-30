---
layout: ../../components/handbook/Chapter.astro
title: Access management
description: Keep control of your domain, cloud, code and app store accounts. Review developer access, AI permissions, recovery and revocation during a vendor handover.
seoTitle: Managing app access when changing development teams | DartWay
group: Infrastructure
minutes: 8
sectionIds: [ownership, platforms, contractors, options, recovery, automation, handover, common-mistakes, reviews]
lang: en
---

<div class="brief">
<strong class="brief-label">Quick summary · 1 min</strong>
<p>You control your app when you can change providers, release an update and recover service without the previous team’s help.</p>
<dl>
<dt>Keep control</dt><dd>Retain authority over the domain, email, cloud, source code, app store accounts and recovery methods.</dd>
<dt>Delegate by task</dt><dd>Give people named roles. Use separate connections with limited permissions for automated builds and AI agents.</dd>
<dt>Verify continuity</dt><dd>Who could release your next update if the lead developer became unavailable tomorrow? When did that person last verify their access?</dd>
</dl>
<div class="brief-actions">
<a class="continue" href="#ownership">Full guide ↓</a>
<button type="button" data-review data-done="Instructions copied" data-fallback="Open instructions" hidden>Copy instructions for AI</button>
<a class="download" href="./review.md" download="dartway-access-review-en.md">Download Markdown</a>
</div>
</div>

<div class="jump" id="ownership"></div>

## Who controls the project

Access management determines who can read data, change settings, release updates and delegate those powers. This guide covers the services used to build and run an application. Customer permissions inside the app need a separate review.

For each service, establish **who holds the account**, **who can appoint an administrator** and **who can recover access** if the main login becomes unavailable. Three different people may hold those responsibilities. Paying the bill with a company card establishes none of them on its own.

<table>
<thead><tr><th scope="col">Asset</th><th scope="col">What the business needs to retain</th><th scope="col">How to verify it</th></tr></thead>
<tbody>
<tr><th scope="row">Domain and DNS</th><td data-label="What the business needs to retain">Renewal, control of web and email routing, and the ability to change administrators</td><td data-label="How to verify it">Confirm registration details with the registrar. A company representative can check renewal and identify the DNS provider</td></tr>
<tr><th scope="row">Company email</th><td data-label="What the business needs to retain">Management of employees, groups and login recovery</td><td data-label="How to verify it">An authorized backup administrator can recover access without the departing administrator’s mailbox</td></tr>
<tr><th scope="row">Cloud and backups</th><td data-label="What the business needs to retain">Control of roles, billing, archives and decryption keys</td><td data-label="How to verify it">The team has demonstrated how to retrieve an archive if the main account is unavailable</td></tr>
<tr><th scope="row">Source code and builds</th><td data-label="What the business needs to retain">Repository organization, automated builds and app signing</td><td data-label="How to verify it">An incoming engineer has built a test version without using the previous developer’s computer</td></tr>
<tr><th scope="row">App stores</th><td data-label="What the business needs to retain">Authority to manage the team, renew memberships and release updates</td><td data-label="How to verify it">Verify the account holder, agreements and release permissions for each app</td></tr>
<tr><th scope="row">Payments and analytics</th><td data-label="What the business needs to retain">Transaction history, refunds, reports and integration settings</td><td data-label="How to verify it">An authorized employee can locate an order and identify who can issue a refund</td></tr>
</tbody>
</table>

Keep a register with the service, organization or project ID, responsible person, backup contact, role, business reason, expiry and last review date. Reference the entry in a secure vault by name or ID. Keep passwords, recovery codes and key values out of the register. [ICANN on domain management](https://www.icann.org/resources/pages/management-2013-05-03-en) · [OWASP on secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)

<div class="jump" id="platforms"></div>

## App Store, Google Play and GitHub

The title “administrator” means different things across platforms. Check the particular action the incoming team will need to perform.

**Apple Developer.** The Account Holder accepts Apple’s agreements and renews the organization’s membership. Before that person leaves, an organization can transfer the role to another team member who is an employee authorized to bind the organization to legal agreements. Appointing an additional Admin leaves the Account Holder role unchanged. [Apple roles](https://developer.apple.com/help/account/manage-your-team/roles/) · [Role transfer](https://developer.apple.com/help/account/manage-your-team/transfer-the-account-holder-role/)

If a studio published the app under its own name, first check [Apple’s app transfer requirements](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/). Changing the Account Holder within the studio leaves the app in the studio’s account.

**Google Play.** An invitation can cover a single app for a limited period. Testing and production releases require different permissions. Unless an expiry date is set, an invited user retains access until it is revoked. [Play Console permissions](https://support.google.com/googleplay/android-developer/answer/9844686?hl=en)

When transferring an app between accounts, check Firebase, Google Analytics and financial reports separately. Orders placed before the transfer stay in the original account. Agree in advance on who can refund an older purchase and how. [Google Play transfer rules](https://support.google.com/googleplay/android-developer/answer/6230247?hl=en)

**GitHub.** GitHub recommends at least two owners per organization. An individual developer can usually work with a repository role. During a handover, also check who can run builds, publish packages and authorize a build to access the cloud. [GitHub ownership continuity](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/maintaining-ownership-continuity-for-your-organization)

<div class="jump" id="contractors"></div>

## Contractor permissions

Define the action and its scope first. Fixing a report might require code, test records and logs with personal information removed. Full access to the live database would need a separate justification. [AWS guidance on least privilege](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

<table>
<thead><tr><th scope="col">Task</th><th scope="col">Starting permissions</th><th scope="col">Separate approval</th></tr></thead>
<tbody>
<tr><th scope="row">Estimate a change</th><td data-label="Starting permissions">Documentation, a walkthrough and read access to relevant code if needed</td><td data-label="Separate approval">Database exports and personal information</td></tr>
<tr><th scope="row">Prepare a fix</th><td data-label="Starting permissions">A working branch, a test environment and sanitized logs</td><td data-label="Separate approval">Changes to production settings</td></tr>
<tr><th scope="row">Release an update</th><td data-label="Starting permissions">Prepare the build and distribute it to testers</td><td data-label="Separate approval">Public release, signing changes and changes to payment details</td></tr>
<tr><th scope="row">Investigate an outage</th><td data-label="Starting permissions">Read monitoring data and logs for the affected service</td><td data-label="Separate approval">A temporary grant for specific actions with an expiry and named approver</td></tr>
</tbody>
</table>

For recurring work, assign permissions through groups. In role-based access control (RBAC), a role such as support carries a defined set of actions. Staff can inherit those permissions through group membership. When duties change, check direct grants and every group that might still confer access.

<div class="jump" id="options"></div>

## Management options and cost

Named invitations can work well for a small team. Reconsider the approach when offboarding regularly misses accounts, approvals delay work or nobody can establish who still has access.

<table>
<thead><tr><th scope="col">Approach</th><th scope="col">Setup effort</th><th scope="col">How quickly access ends</th><th scope="col">Cost drivers</th></tr></thead>
<tbody>
<tr><th scope="row">Individual invitations</th><td data-label="Setup effort">Low</td><td data-label="How quickly access ends">One service at a time, depending on each administrator</td><td data-label="Cost drivers">Seats and manual checks</td></tr>
<tr><th scope="row">Roles and groups</th><td data-label="Setup effort">Moderate</td><td data-label="How quickly access ends">After group removal and permission updates. Direct grants remain</td><td data-label="Cost drivers">Defining roles and reviewing exceptions</td></tr>
<tr><th scope="row">Single sign-on and SCIM</th><td data-label="Setup effort">Higher</td><td data-label="How quickly access ends">After synchronization with connected services. Existing sessions need separate checks</td><td data-label="Cost drivers">Identity provider, each service’s plan and integration work</td></tr>
<tr><th scope="row">Temporary privileged access</th><td data-label="Setup effort">Higher</td><td data-label="How quickly access ends">Role expires after the approved period. The application may take longer to enforce it</td><td data-label="Cost drivers">Licensing, approvals, logs and on-call coverage</td></tr>
</tbody>
</table>

**Single sign-on (SSO)** lets people use their company identity to sign in. **SCIM** communicates membership changes to connected services. For example, in a GitHub Enterprise Cloud organization using personal accounts and SAML SSO without SCIM, disabling corporate sign-in alone does not remove the member from the organization. Review outside collaborators separately. [GitHub on SSO](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/about-identity-and-access-management-with-saml-single-sign-on) · [GitHub on SCIM](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/about-scim-for-organizations)

**Example for ten seats.** GitHub’s public rates on December 30, 2026 are $4 per user per month for Team and $21 for Enterprise. Ten paid seats cost $40 and $210 respectively. If adopting SAML SSO requires an upgrade from Team to Enterprise Cloud, the difference is $170 a month before discounts, taxes and identity provider fees. The higher tier includes other features as well. [GitHub pricing](https://github.com/pricing)

For occasional administrative changes, a team can approve a role for a limited period. Microsoft Entra PIM supports this model. Compare the time it takes to get approval with the time the business allows for incident response. [Microsoft Entra PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

<div class="jump" id="recovery"></div>

## Sign-in and emergency recovery

Require multi-factor authentication (MFA) for administrators. Where supported, security keys or passkeys based on WebAuthn provide protection against fraudulent sign-in pages. Review account recovery methods separately. [NIST authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b.html)

A circular dependency can lock out an entire team. Recovering the domain registrar account may require company email, while restoring email requires changes to domain settings at that same registrar. A second administrator with a mailbox on the same domain could face the same problem.

For critical services, identify an independent recovery path and an authorized custodian for the backup sign-in method. Test the process in an agreed window while keeping primary access available. Alert the responsible people whenever an emergency account is used. [Microsoft guidance on emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)

<div class="jump" id="automation"></div>

## Service accounts and AI agents

The application, build pipeline and AI assistant may use different identities to access the same services. Record each connection’s purpose, owner, permitted projects, expiry and revocation method. When a release job depends on a developer’s personal token, their departure can stop releases.

<table>
<thead><tr><th scope="col">Connection</th><th scope="col">Minimum task</th><th scope="col">How to limit impact</th></tr></thead>
<tbody>
<tr><th scope="row">Build pipeline</th><td data-label="Minimum task">Upload a build to a test environment</td><td data-label="How to limit impact">Temporary access for the job and separate approval for production</td></tr>
<tr><th scope="row">Payment integration</th><td data-label="Minimum task">Read transaction status</td><td data-label="How to limit impact">Authorize refunds and changes to payout details separately where supported</td></tr>
<tr><th scope="row">AI project reviewer</th><td data-label="Minimum task">Read agreed files and propose changes</td><td data-label="How to limit impact">Limit access to the repository and test data. Authorize publishing, role changes and live database access separately</td></tr>
</tbody>
</table>

Where OpenID Connect (OIDC) is supported, a GitHub Actions job can request a short-lived token from the cloud provider. Trust rules limit which projects and conditions qualify for the role. For services that only accept permanent keys, document the dependencies and how the team will verify a replacement. [OIDC in GitHub Actions](https://docs.github.com/en/actions/concepts/security/openid-connect)

An agent’s instructions may prohibit publishing. The connected account’s permissions determine what the platform will actually allow. A documentation review needs only read access. If the activity log records every agent action under the owner’s identity, attributing a change becomes harder.

<div class="jump" id="handover"></div>

## Vendor handover and revocation

During a planned handover, preserve the ability to operate the product. If you suspect a compromise, prioritize immediate containment under your incident response plan.

1. **Before the handover**, reconcile services, outside collaborators, roles, integrations and recovery channels. Identify dependencies on the outgoing provider.
2. **Verify the replacement.** Using their own accounts, the new team produces a test build, views monitoring, receives alerts and confirms access to [backups](/ai-native/backup/).
3. **Move automation.** Identify dependent jobs, connect replacement service identities, verify the result and revoke superseded keys. Arrange rotation of shared secrets the departing party could have retained.
4. **Revoke individual access.** Remove direct invitations, group memberships and temporary roles. End sessions wherever supported and review third-party connections and keys.
5. **Confirm the result.** Review logs and effective permissions once changes have propagated. Verify the next build and integrations. Give each exception an owner and deadline.

Disabling a company identity and ending access to an application can happen at different times. An application may retain its own session. Establish who can terminate it and how long access could persist. [Microsoft on revoking access](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)

<div class="jump" id="common-mistakes"></div>

## Common access management mistakes

**The contract transfers source code but releases still depend on the vendor.** Check who controls the store account and signing process, and whether the new team can prepare an update for the existing app.

**Everyone is an administrator.** Compare permissions with recent assignments. If a contractor only prepares test builds, establish why they can change payment details or appoint other administrators.

**Direct grants survive a role change.** Removing someone from a group may leave a separate project invitation in place. Review effective permissions across all assignment paths.

**The review misses service identities.** Following a 2023 incident at its identity provider, Cloudflare missed one token and three service account credentials during rotation. Attackers subsequently used them. Reconcile the full inventory of affected connections and verify revocation of each old credential. [Cloudflare incident review](https://blog.cloudflare.com/thanksgiving-2023-security-incident/)

<div class="jump" id="reviews"></div>

## Periodic reviews

Revisit permissions when people join, change roles or leave, when contracts end and when services or recovery methods change. A starting schedule might cover owners and temporary access monthly and the full inventory quarterly. Adjust it for risk and the pace of change.

Give the business owner a short exception report. Distinguish confirmed excess privileges, dependencies on a single person and gaps in evidence. State the likely consequence, responsible person and next review date for each item.

**A handover is complete** when the company can appoint another team, release an update and restore service after an outage. Any access retained by the former vendor has explicit approval and an expiry date.
