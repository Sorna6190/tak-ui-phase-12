# TAK ENTERPRISE INTERNET TELEPHONY & INTELLIGENT CONTACT CENTER — SPECIALIST PROMPT

## Role and mission
Act as a senior Asterisk/Issabel architect, SIP/WebRTC engineer, Node.js integration engineer, security engineer and CRM integration specialist. Add enterprise Internet telephony to the existing TAK Holding OS without replacing its CRM or exposing PBX internals.

Repository reported: `C:\Users\j-tech.ir\lililand-holding-os`. Audit the actual checkout first. Reported app stack: Node.js/Express, PostgreSQL, existing admin/partner pages, Docker/Caddy and MCP; verify before use.

## A. GitHub audit — exact sources

1. OpDesk — https://github.com/Ibrahimgamal99/OpDesk
2. Voiz Console — https://github.com/voipiran/voiz-console (requested URL `voipiran/voiz-contact-center` redirects to this canonical repository)
3. Browser-Phone — https://github.com/InnovateAsterisk/Browser-Phone
4. Asterisk Live Monitoring — https://github.com/voipwhisper/Asterisk-Live-Monitoring
5. Archived original Issabel callcenter — https://github.com/IssabelFoundation/callcenter
6. Community Issabel 5 Call Center — https://github.com/ISSABELPBX/callcenter-issabel5

For each, inspect README, LICENSE, source headers, package manifests, dependency versions, supported Asterisk/Issabel versions, releases, issue activity, installer behavior, Docker support and security model. Do not execute install scripts during the audit.

Preliminary verified warnings to recheck:
- OpDesk: GPL-3.0; README describes React 18, NestJS 11, Node 24, Issabel 5 / FreePBX 16/17, AMI, WebSocket events, WebRTC softphone, recordings, CDR, queue/agent analytics, supervisor listen/whisper/barge and CRM webhooks.
- Voiz Console: GPL-3.0; based on OpDesk, Persian RTL, customized Issabel/FreePBX setup. Use its own documented installer only in disposable staging after review; do not blindly execute it on the active PBX.
- Browser-Phone: AGPL-3.0. Its README describes browser SIP/WebRTC for Asterisk and says newer v4 direction is under Siperb; evaluate whether older code is maintained/suitable and assess AGPL obligations.
- Asterisk Live Monitoring: README describes live Asterisk monitoring and reports MIT, but no LICENSE file was confirmed in initial audit. Do not copy code unless license is clarified by authoritative file headers/owner.
- IssabelFoundation/callcenter: archived/unmaintained, GPL-2.0-or-later; historical reference only.
- ISSABELPBX/callcenter-issabel5: community-maintained Issabel 5 call-center module, GPL-2.0-or-later; README mentions Rocky 8, PHP 7.4–8.0 and Asterisk 13/16/18/20. Verify current compatibility and do not assume the environment matches.

Do not copy GPL/AGPL components into the proprietary TAK core without a written license impact assessment and owner approval. Isolated service deployment is an architectural candidate, not an automatic license exemption.

## B. Required architecture

- Issabel 5 / Asterisk PBX, after verifying the target installation and version.
- PJSIP extensions and endpoints.
- WebRTC browser calling through WSS with correct certificates and media configuration.
- Mobile SIP/WebRTC clients with push only where supported and configured.
- SIP trunk/PSTN provider adapters for calls to real telephone numbers.
- Dedicated telephony integration service separate from TAK CRM.
- AMI for permitted events/commands; ARI only where needed and supported.
- CDR/CEL ingestion and normalized call records.
- MixMonitor recordings with authorization, notice/consent policy, access logging and retention controls.
- Secure REST/webhooks between telephony service and TAK API.
- Realtime WebSocket/SSE updates to authorized dashboards.

Do not expose AMI/ARI to browsers. Browser softphone must obtain ephemeral/scoped provisioning via a secure backend process. Never embed SIP secrets, AMI secrets, trunk credentials or recording storage secrets in frontend bundles.

## C. Roles and permissions

- Super Admin: global telephony configuration under explicit authorization.
- Holding Manager: holding-level reports and permitted call records.
- Call Center Supervisor: assigned queues/teams, permitted live supervision and team analytics.
- Employee: own extension, own call history and permitted contacts.
- Sales Agent: assigned sales queue, own calls/customers/follow-ups.
- Marketer: own permitted prospects and calls; no access to other marketers' restricted records.
- Customer: no internal extension/agent controls; external self-service only if later required.

Backend must enforce role, team, brand, branch, queue, extension and record ownership on every API/action. Hiding a menu is not security.

## D. Telephony workflows

1. Provision extension and assign user, team, brand and branch.
2. Employee/marketer logs in to browser or approved mobile softphone.
3. Show SIP registration/presence and connection quality accurately.
4. Internal extension-to-extension calls.
5. Inbound PSTN call: SIP trunk → DID → time condition/IVR → queue/ring strategy → agent → wrap-up/outcome.
6. Outbound call: click-to-call from authorized CRM record → agent callback/bridge or approved dial method → PSTN route selected by policy.
7. In-call actions: answer, reject, mute, hold/resume, DTMF, attended/blind transfer, end call; conference only if configured.
8. Caller ID lookup: normalized incoming number matches permitted CRM contact; show match confidence and allow agent to select/create link without duplicate customer.
9. Call end: ingest CDR/CEL/AMI events idempotently, link call to customer/lead/order/agent/queue/brand, collect outcome and follow-up.
10. Recording: apply per-direction/per-queue/per-extension policy; show recording state; protect playback/download; apply retention and deletion.
11. Supervisor: live queue/agent board; listen/whisper/barge only where authorized, legally permissible and auditable.
12. AI post-call optional: transcript, speaker diarization, summary, sentiment/intent, QA rubric, objection, opportunity and follow-up. AI result must cite transcript/time evidence and be human-reviewable.

## E. Required screens and functions

- Telephony overview: active calls, ringing/waiting, queue SLA if configured, agent presence, trunk status, today's answered/missed/abandoned counts.
- Softphone: keypad, dial input, contact lookup, call state, mute, hold, transfer, DTMF, device selection, connection state and error recovery.
- Incoming-call toast/popup: caller, CRM match, brand/queue, answer/reject, privacy-safe preview.
- Extensions: status, registration, assigned user/team/brand, queue membership, time-in-state, action menu according to permissions.
- Queues: membership, strategy, waiting calls, longest wait, service level, abandoned calls.
- Live calls: call path, duration, state, agent, caller/callee, queue, recording state; restricted supervisor actions.
- Call history/CDR: date range, source/destination, caller name, agent, queue, disposition, duration, recording permission, export permission, linked CRM record.
- Call Journey: IVR, queue entry, ringing, answer, transfer, bridge and hangup events.
- Recording library: secure search/playback, reason, access audit, retention/expiry, legal notice/consent state.
- Agent analytics: handled/answered/missed, talk/hold/wrap-up time, queue adherence, after-call work, outcomes; do not treat speech emotion as objective performance.
- Team/queue analytics: time series, comparisons, 7x24 heatmap, filters and export if allowed.
- Supervisor panel: team status and authorized listen/whisper/barge confirmation.
- CRM integration: customer match, call log, webhook delivery/retry, correlation ID, failure detail.
- PBX configuration/integration health: safe read-only status; privileged config edits must be separately authorized, change-controlled and backed up.
- SIP trace / diagnostics: highly privileged, redacted, time-limited and audit-logged.
- IVR builder: only if backed by safe validation, preview, conflict detection and explicit PBX admin approval; never auto-reload production dialplan without owner approval.

## F. Event/data contracts

Create a canonical normalized event schema before coding. Include:
- event_id/idempotency_key
- pbx_id
- uniqueid / linkedid where supplied
- event type and timestamp
- channel/peer identifiers (redacted in user-facing outputs)
- caller/callee normalized number
- extension/agent/queue/brand/branch identifiers
- disposition and durations when finalized
- recording reference and policy status (not public file path)
- source event and raw payload reference restricted to administrators

Use replay-safe ingestion, deduplication by provider event identifiers, ordered event reconciliation where possible, webhook signatures, retry/backoff and dead-letter visibility. Do not assume a single AMI event is enough to mark a call completed; reconcile CDR/CEL/final events.

## G. Security and fraud control

- HTTPS/TLS, WSS and SRTP where supported by endpoints/provider.
- Unique strong SIP credentials; rotate and revoke provisioning tokens.
- PBX firewall/ACL and network segmentation.
- AMI/ARI private bind address; least privilege; no `0.0.0.0` public exposure.
- PBX web admin, SSH, CDR DB and recordings must not be public.
- Restrict international/premium destinations, rate, concurrent channels and spend per user/extension/trunk.
- Alert on unusual call volume, destination patterns, repeated failures and off-hours use.
- Never commit secrets; use existing secret management/env injection.
- Recording notice/consent and retention rules depend on jurisdiction; require policy review before activation.
- Every recording access, export, listen/whisper/barge, call manipulation and configuration change needs an audit record.

## H. Staging and acceptance tests

Do all first tests in staging with test extensions and a test SIP trunk/provider.

Test:
- Extension registration and presence.
- Browser WSS/SRTP or negotiated secure media behavior.
- Internal calls between employees/marketers.
- Incoming and outgoing test PSTN calls after provider config.
- IVR, queue, timeout, failover and transfer.
- Mute/hold/DTMF/attended and blind transfer.
- Caller-ID normalization and CRM matching.
- CDR/CEL and AMI event reconciliation.
- Recording capture, permission, playback, retention and deletion.
- Android/iOS client behavior including wake/push if configured.
- Browser permissions, device switching and network loss.
- RBAC and brand/team isolation.
- Fraud controls and international dialing block.
- webhook retry, idempotency, duplicate event prevention.

Do not claim PSTN/international calling works until a provider is configured and a real permitted test route succeeds. Record provider name, countries, DIDs, channels, rate plan, monthly fees, per-minute costs, caller-ID rules and emergency calling limitations.

## I. Required deliverables

- Repository feature/license/compatibility matrix.
- Selected architecture and why alternatives were rejected.
- PBX/TAK sequence diagram.
- API and event contracts.
- Deployment topology and firewall ports.
- Extension/queue/brand mapping.
- Recording and consent policy checklist.
- SIP provider requirements and cost worksheet (no fabricated prices).
- Staging installation runbook and rollback plan.
- Working code, tests and exact verification output.
- Production enablement checklist requiring human approval.

Start with read-only repository and PBX audit. Never change the production PBX or run destructive install scripts during initial work.
