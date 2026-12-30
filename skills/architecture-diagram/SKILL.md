---
type: Skill
name: architecture-diagram
title: "Architecture Diagram"
description: "Use to diagram a software system, cloud deployment, network boundary, or data flow. Trace connections to evidence and create an offline HTML file with inline SVG."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/creative/architecture-diagram/SKILL.md"
tags: ["architecture", "diagrams", "svg", "html", "infrastructure"]
timestamp: "2026-12-30T19:51:29Z"
okf_version: "0.1"
author: "Cocoon AI (hello@cocoon-ai.com), ported by Hermes Agent"
license: MIT
---

# Architecture Diagram

Start with the question the diagram must answer. A request path shows who calls whom.
A deployment view shows where components run. Use separate views if combining them obscures either answer.

## Trace the system

1. Identify the audience, environment, and scope. Label the view as current, proposed, or a comparison.
2. Read the relevant routes, configuration, manifests, or supplied notes. Record a source for each important connection.
3. List each caller, destination, action, protocol if known, and the data that crosses the boundary.
4. Check the direction against the implementation. For a queue, distinguish the publisher, broker, and consumer.
5. Separate confirmed facts from assumptions. A dependency in a manifest alone cannot establish a runtime call.

Show only boundaries that the evidence supports. A deployment group alone cannot establish a trust boundary.
If an unknown connection matters, mark it as unverified and state what would confirm it.

## Draw the view

Copy the [offline example](assets/architecture.html) to the requested destination or a new project-specific HTML file.
Replace the example title, components, paths, caption, and text alternative. Leave the installed template intact.
The example shares components between two layouts. Update the routes, labels, and descriptions in both layouts.

- Arrange the main path in reading order. Group related components inside labeled boundaries.
- Draw paths behind opaque nodes. Point each arrow from the initiator to its destination.
- Label each arrow with an action or payload. Show a return path only when the distinction matters.
- Route paths around unrelated boxes. Keep arrowheads at box edges and labels clear of lines.
- Use text or line style as well as color. Explain any special notation outside the boundaries.
- Give the SVG a unique title and description. Summarize the flow in ordinary text below the graphic.

Keep styles, fonts, and graphics local to the file. Use system fonts and inline SVG.
Escape names from source files as text. Omit secrets, private data, scripts, and external requests.

## Check the result

1. Trace the main path in the rendered file. Compare each hop and boundary with its source.
2. Open the file offline at desktop and phone widths. Check for clipped text, collisions, and hidden arrowheads.
3. On a narrow screen, keep labels readable. If the diagram scrolls, check keyboard access to the entire view.
4. Check that the text summary explains the same flow without color or graphics.
5. Deliver the file link, scope, and unresolved assumptions. Identify any rendering checks you could not run.

## Sources and attribution

Adapted by dirtybits from [Cocoon AI](https://github.com/Cocoon-AI/architecture-diagram-generator/blob/4b9087d55268c79a935105439dbcd37b630fc3f3/architecture-diagram.zip) via the
[Hermes Agent version 1.0.0](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/creative/architecture-diagram/SKILL.md). [MIT notices](LICENSE.txt).
