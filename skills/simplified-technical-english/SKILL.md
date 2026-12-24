---
type: Skill
name: simplified-technical-english
title: "Simplified Technical English"
description: "Use when writing or reviewing technical explanations in documentation, procedures, test plans, handoffs, and chat. Also use for tables, UI labels, issue and PR titles, and Git branch names. Explain who does what, how a system makes a decision, what a value measures, and when to stop. Preserve exact identifiers."
resource: "https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf"
tags: [documentation, technical-writing, naming, git, workflow]
timestamp: "2026-12-24T19:07:44Z"
okf_version: "0.1"
license: MIT
---

# Simplified Technical English

Write for someone who starts reading here. Make the meaning clear before you shorten
the text. Apply this to short replies and follow-ups too. Keep chat natural.

## Establish the meaning

- Check who does what, under which conditions, and with what result. Read the nearby
  definitions, formulas, and exceptions before expanding shorthand.
- Distinguish proposals, requirements, capabilities, and observations. “The client can
  retry” does not tell you whether the client retried a particular request.
- State what an approval, test, flag, or status permits and what it does not permit.
- In a review, quote the unclear phrase. Explain what the reader cannot tell from it.
  Give a replacement when the source supports one. Otherwise, identify the missing fact
  or ask a focused question. Never guess the actor, cause, threshold, or stop condition.

## Separate descriptions from instructions

**Descriptions** explain what happens. Name the person or system that acts. Give one idea
per sentence. Start each paragraph with its topic. Repeat key terms to connect related ideas.
If the source says how a change affects a result, give the direction of the change.

**Instructions** tell the reader what to do. Name the action and its object. Give one
command per sentence unless the actions must occur at the same time. If the reader needs
a condition before acting, put it first, followed by a comma. Describe the expected result
in a separate sentence.

| Purpose | Example |
| --- | --- |
| Describe automatic behavior | If verification fails, the server pauses the deployment. |
| Give the operator an instruction | If verification fails, pause the deployment. |

Use the Issue 9 limits when you edit technical documentation. Allow up to 20 words per
sentence in a procedure and 25 in a description. Limit each descriptive paragraph to
one topic and six sentences. Split long sentences or use lists. Keep essential details.

## Use descriptive names throughout

- Name a request by purpose and a measurement by event. Write `the retry request` and
  `the token count after the retry`. Even `the second request` makes readers reconstruct the sequence.
- Use one term for one meaning. Follow the specification or interface. Keep that term in
  steps, headings, tables, and summaries. Do not invent aliases or acronyms. For a new
  field, prefer `tokens_after_retry` over `C2`.
- Preserve commands, field names, environment variables, formulas, protocol values, and external
  identifiers exactly. Put the meaning beside each required code, as in “the end-of-stream marker
  `[DONE]`.” If `C2` is undefined, check what it measures and when to record it.
- If `it`, `this`, or `the count` could mean two things, repeat the specific noun. Distinguish a
  request from its response and a count of attempts from a count of tokens.
- Rephrase groups of more than three words that act as one noun. For example, change
  “backup file storage location” to “location of the backup files.” Give official technical
  names in full on first use.

## Use direct language

- Remove unnecessary words and sentences without changing the technical meaning.
- Use active voice. If the actor is unknown, a description can use passive voice.
  “The file was deleted” does not establish that the user deleted it.
- Use a verb for the action. Change “perform a comparison of the prices” to “compare the prices.”
- Replace idioms and metaphors with the operation or result. If a simpler word leaves
  the meaning unclear, rewrite the sentence. Keep articles, nouns, and verbs that complete
  the sentence. In technical documentation, write contractions in full.

## Labels

Make a heading, link, or status clear on its own. Lead with the topic. Add a required
reference where readers need to look it up.

| Purpose | Label |
| --- | --- |
| Name a test | Wallet reconnection after session expiry |
| Report a status | Base Sepolia deployment paused |
| Link to a numbered requirement | Emergency pause and role custody (Base Mainnet requirement `A3`) |

## Write a procedure

For “run the preflight,” name the checks or link to the exact checklist. For “wait for idle,”
name the system and the signal that ends the wait. For “add one,” say what counts as one
and when to count it. Preserve timeouts, failure actions, and rollback instructions.

Keep required steps out of notes. For a safety instruction, preserve the risk label.
Give the condition or command first. Then explain the hazard or consequence.

### Example of a streaming retry

“Send B, read it to `[DONE]`, and take snapshot C2” hides which request to send and what to
record. In this example, a client canceled a streaming request. The test counts failed
attempts too. The server has 60 seconds to become idle after the retry.

1. Check that the server still runs the configured model.
2. Check that the server reports no active requests.
3. If either check fails or the result is unknown, stop the test.
4. Immediately before sending the retry, add one to the number of requests attempted in this test.
5. Resend the canceled request with the same `Idempotency-Key` header value.
6. Read the retry response until you receive the end-of-stream marker `[DONE]`.
7. If the stream ends without `[DONE]`, stop the test.
8. Wait up to 60 seconds for the server to report no active requests.
9. If the server is still busy after 60 seconds, stop the test.
10. Record the server’s running total of generated tokens after the retry.
11. Record the end time of the test in UTC.

## Explain a calculation

Name the quantity, unit, and event for each reading. Explain what the result means, even
when readers need the original formula. For example, a standalone `C2 − C1` leaves both
readings unexplained.

> The server’s counter showed 1,200 generated tokens before the retry and 1,245 after the retry.
> The increase was 45 tokens (1,245 − 1,200). That count represents the retry only if
> the counter did not reset and no other request contributed tokens.

## Explain how a system makes a decision

Name the options that qualify. Separate the rules that exclude options from the factors
that affect their rank. Explain how the system combines those factors and selects an option.
If the source mentions a score without defining it, flag the gap. Do not assume that the
lowest score means the lowest price.

“The best deal wins” hides the selection rule. In this example, the formula is
`score = price + 2 × delivery_days`. The delivery time affects only the score.

> The order system compares only offers for items in stock. To calculate each score,
> the system adds $2 to the quoted price for each day until delivery.
> The system selects the offer with the lowest score.
>
> A $20 offer with delivery in three days has a score of $26.
> A $22 offer with delivery in one day has a score of $24.
> The system selects the $22 offer. The buyer pays $22.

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

Check the repository instructions first. Follow any required namespace and format.
Otherwise, use `<change-type>/<specific-topic>`. Name the affected behavior in lowercase
words separated by hyphens, as in `fix/wallet-connect-button-handling`.
Avoid vague topics such as `updates` or `misc-work`.

Use `fix/` for defects, `feat/` for new capabilities, `docs/` for documentation only,
and `test/` for tests only. Use `refactor/` for code changes that preserve behavior,
`ci/` for builds or automation, and `chore/` for other maintenance.

Keep the type and topic after any required prefix, as in `codex/fix/wallet-connect-button-handling`.
An agent name, ticket number, phase number, or acronym alone does not identify the change.

## Review the result

1. Read a step from the middle without the notes or earlier chat. Can the reader tell
   what to do, what to expect, and when to stop?
2. Hide the codes and step numbers. If two items now look identical, name what distinguishes
   them. Restore required identifiers beside their meanings.
3. Cover the formula. Can the reader explain what the system compares and why it selects
   one option? Check the explanation against a worked example. Read each table value with
   its row and column headings.
4. Check that each term has one meaning throughout. For a branch, verify the change type,
   topic, and repository naming rules.
5. Compare the revision with the source. Preserve the actor, order of events, values, units,
   identifiers, safety limits, and approval boundaries. Report contradictions separately.

## Scope and formal reviews

This skill adapts selected rules from [ASD-STE100 Issue 9](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf).
The software examples and the advice for chat, labels, decisions, tables, and Git are local
applications. The [overview of Simplified Technical English](https://en.wikipedia.org/wiki/Simplified_Technical_English)
gives background.

For a formal review, use the full rules and dictionary of the requested edition.
This skill alone cannot establish compliance. Report any checks you could not complete.

- Check the approved meaning, part of speech, and form of each dictionary word in context.
  A listed alternative can require a change to the whole sentence.
- Check technical nouns and verbs against the categories in Section 1.
- Use the counting rules in Section 8. For example, `60 seconds` counts as one word.

## Citations

- [Section 1](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=45) and the
  [Part 2 dictionary guide](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=131)
  explain how to check words and technical terms.
- [Rules 2.1–2.2](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=63),
  [3.6–3.7](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=71), and
  [4.1–4.5](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=77)
  cover long names, actions, and sentence structure.
- [Section 5](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=87) covers
  procedures and notes. [Section 6](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=95)
  covers descriptions and paragraphs.
- [Section 7](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=103) covers safety
  instructions. [Section 8](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=107)
  covers punctuation and word counts.
- [Section 9](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=115) covers
  sentence revisions and consistent wording. [Recommendations GR-3 and GR-4](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf#page=125)
  address ambiguous pronouns.
