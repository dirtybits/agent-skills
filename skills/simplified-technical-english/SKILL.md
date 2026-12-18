---
type: Skill
name: simplified-technical-english
title: "Simplified Technical English"
description: "Use when writing or reviewing technical explanations in chat, handoffs, test plans, procedures, documentation, tables, UI labels, issue and PR titles, or Git branch names. Replace ambiguous shorthand with descriptive names at the point of use. Explain what each step does, what each measurement represents, and when to stop. Preserve exact technical identifiers."
resource: "https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf"
tags: [documentation, technical-writing, naming, git, workflow]
timestamp: "2026-12-18T19:19:42Z"
okf_version: "0.1"
license: MIT
---

# Simplified Technical English

Write for a reader who joins the conversation at this step. Name the object of each action
and what distinguishes it. Apply this to short replies and follow-ups as well as documents.

## Use descriptive names throughout

- Prefer the purpose or event over a letter, number, or position. Write `the retry request`
  and `the token count after the retry`. Replacing `B` with `the second request` still makes the
  reader reconstruct the sequence.
- Do not invent aliases or acronyms for convenience. Even after a definition, keep using the
  descriptive name in steps, headings, tables, and summaries. Step numbers can show order.
  When naming a new field, prefer `tokens_after_retry` over `C2`.
- If readers need a code to find a record or operate a system, put the meaning next to the
  code. For example, write “the end-of-stream marker `[DONE]`.” Preserve commands, field names,
  environment variables, formulas, protocol values, and external identifiers exactly.
- When `it`, `this`, `the count`, or `the window` could mean two things, repeat the specific noun.
  Distinguish a request from its response, a count of attempts from a count of tokens, and a
  time interval from an application window.
- Check the source before expanding shorthand. If the meaning is missing, flag the specific
  gap or ask a focused question such as “Which counter should I record after the retry?”
  Do not invent an object, threshold, or stop condition.

## Core rules

1. **Name the topic where the reader needs it.** A standalone heading, link, or status must make
   sense on its own. In a table, let the title and headers supply shared context.
2. **Use one term for one meaning.** Choose a familiar term and use it consistently. Do not switch
   between synonyms such as `report`, `claim`, and `dispute` unless they identify different objects.
3. **Use one topic per paragraph.** Split mixed requirements, explanations, and exceptions into
   separate paragraphs or lists.
4. **Give one command per sentence.** Keep actions together only when they must occur at the
   same time. Use active voice and name the actor when ownership matters.
5. **Put the condition before the action.** For example, `If verification fails, keep the deployment paused.`
6. **Keep instructions short.** Aim for 20 words or fewer per sentence in a procedure.
   Split long steps before cutting words that identify the object, timing, or condition.
7. **Use vertical lists for complex information.** Put each condition, action, or result on its own
   line.
8. **State limits explicitly.** Say what an approval, test, flag, or status permits and what it
   does not permit.

## Labels

Lead with the topic. Add a required reference where readers need to look it up.

| Purpose | Label |
| --- | --- |
| Name a test | Wallet reconnection after session expiry |
| Report a status | Base Sepolia deployment paused |
| Link to a numbered requirement | Emergency pause and role custody (Base Mainnet requirement `A3`) |

## Instructions

For “run the preflight,” name the checks or link to the exact checklist. For “wait for idle,”
name the system and the signal that ends the wait. For “add one,” say what counts as one
and when to count it. Give the expected result. Preserve timeouts, failure actions, and rollback
instructions.

### Example of a streaming retry

“Send B, read it to `[DONE]`, and take snapshot C2” hides which request to send and what to
record. In this example, a client cancelled a streaming request. The test counts failed
attempts too. The server has 60 seconds to become idle after the retry.

1. Check that the server still runs the configured model.
2. Check that the server reports no active requests.
3. If either check fails or the result is unknown, stop the test.
4. Immediately before sending the retry, add one to the number of requests attempted in this test.
5. Resend the cancelled request with the same `Idempotency-Key` header value.
6. Read the retry response until you receive the end-of-stream marker `[DONE]`.
7. If the stream ends without `[DONE]`, stop the test.
8. Wait up to 60 seconds for the server to report no active requests.
9. If the server is still busy after 60 seconds, stop the test.
10. Record the server’s running total of generated tokens after the retry.
11. Record the end time of the test in UTC.

### Explain a calculation

Name the quantity, unit, and event for each reading. Explain what the result means, even
when readers need the original formula. For example, a standalone `C2 − C1` leaves both
readings unexplained.

> The server’s running total rose from 1,200 generated tokens before the retry to 1,245 tokens after the retry.
> The increase was 45 tokens (1,245 − 1,200). Attribute those tokens to the retry only if
> the counter did not reset and no other request contributed.

## Tables and decision summaries

- Start with the decision and the comparison. State the assumption that could change the answer.
- Read a value with its row and column labels. Give the unit, time period, and basis once where
  readers can see them. For example, replace `Market B/d` with `Billions of tokens per day`.
- Name the comparison and explain the sign. For `Daily revenue above wholesale`, explain what
  a negative value means. Use `profit` only when the calculation accounts for the relevant costs.
- Distinguish observed values, estimates, assumptions, and targets. For example, `Required output
  tokens per second` and `Measured output tokens per second` answer different questions.
- Explain missing or inapplicable values near the table. Keep them distinct from zero.
- For wording edits, preserve formulas, links, units, and labels used as lookup keys. Check a
  representative result before and after the edit. Inspect the rendered table for clipped text.

## Git branch names

Inspect the repository instructions before creating a branch. Follow a required namespace or branch
format when one exists.

If the repository leaves the format open, use the change type and topic.

```text
<change-type>/<specific-topic>
```

Select the change type that describes the work.

- `fix/` for a defect or incorrect behavior.
- `feat/` for a new user or system capability.
- `docs/` for documentation-only work.
- `refactor/` for a behavior-preserving code restructure.
- `test/` for test-only work.
- `ci/` for build or automation changes.
- `chore/` for maintenance that does not fit another type.

Use a short kebab-case topic that names the affected behavior, such as
`fix/wallet-connect-button-handling`, `docs/base-sepolia-gate-labels`, or
`feat/stripe-walletless-purchases`. Avoid vague topics such as `updates` or `misc-work`.

If the environment requires an agent namespace, keep the type and topic after the namespace,
as in `codex/fix/wallet-connect-button-handling`. Do not use an agent name, ticket number,
phase number, or acronym as the only topic.

## Review the result

1. Read a step from the middle without the earlier chat or a separate legend. Read a table
   cell with its headers. Can the reader tell what to do, what the value measures, and when to stop?
2. Hide the codes and step numbers. If two items now look identical, name what distinguishes
   them. Restore required identifiers beside their meanings.
3. Check that each term has one meaning throughout. For a branch, verify the change type,
   topic, and repository naming rules.
4. Compare the revision with the source. Preserve the order of events, values, units, code
   identifiers, safety limits, and approval boundaries. Report contradictory instructions.

## Sources and scope

This skill adapts selected principles from [ASD-STE100 Issue 9, Part 1](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf).
The guidance for chat, labels, measurements, and Git is a local application of those principles.
Use the [overview of Simplified Technical English](https://en.wikipedia.org/wiki/Simplified_Technical_English)
for background. These checks alone do not establish formal compliance. For a compliance review,
use the requested edition’s full rules and dictionary.

## Citations

- [Rules 1.8–1.11](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=45)
  cover the choice and consistent use of technical names.
- [Rules 4.1–4.3](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=77)
  and [5.1–5.4](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=87)
  cover sentence structure, lists, commands, and conditions.
- [Rule 9.4](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=122)
  addresses consistent wording. [Recommendations GR-3 and GR-4](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=125)
  address ambiguous pronouns.
