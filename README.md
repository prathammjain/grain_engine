<div align="center">

![Grain Engine project banner](assets/project-banner.svg)

# GRAIN ENGINE

### Applied AI for meal understanding and nutrition estimation

**Parse → Retrieve → Judge → Calculate → Explain**

A modular meal-analysis engine that turns natural-language food descriptions into structured foods, portions, nutrition estimates, and item-level confidence.

[Architecture](#architecture) · [Evaluation](#evaluation) · [Development](#development)

</div>

---

## What it does

Grain Engine explores a practical question in applied AI: **how do you make an LLM-powered nutrition workflow more grounded, measurable, and explainable than a single prompt?**

Instead of asking a model to guess the final calories and macros, the pipeline separates language understanding, food retrieval, candidate selection, deterministic arithmetic, and confidence reporting.

## Architecture

```mermaid
flowchart LR
    A["Meal description"] --> B["LLM parsing"]
    B --> C["Food candidate retrieval"]
    C --> D["Candidate judgement"]
    D --> E["Deterministic portion maths"]
    E --> F["Nutrition result"]
    F --> G["Confidence + reasons"]
```

| Stage | Responsibility |
|---|---|
| Parse | Extract foods, serving descriptions, and stated quantities |
| Retrieve | Find relevant food candidates from available nutrition references |
| Judge | Select the best candidate and produce an independent cross-check |
| Calculate | Apply portion and nutrient arithmetic in code |
| Explain | Return item-level confidence and supporting reasons |

The design deliberately keeps arithmetic outside the language model. Model output is used for interpretation and selection; code handles numeric calculations.

## Engineering focus

- **Grounded retrieval:** use food candidates rather than relying on free-form model recall
- **Structured outputs:** represent foods, portions, and results as typed data
- **Deterministic calculations:** keep serving-size arithmetic in application code
- **Evaluation-first development:** maintain a practice set and a scorer for repeatable experiments
- **Observability:** inspect pipeline stages, token use, and execution time
- **Resilience:** avoid treating degraded runs as valid cached results

## Evaluation workflow

The repository includes a practice set of meal examples and a scoring harness that exercises the current engine implementation. The intent is to make changes measurable and to support error analysis at the meal and pipeline-stage level.

Evaluation is an active engineering workflow; no unverified accuracy or benchmark-improvement claim is made here.

## Repository map

```text
practice-set/   Meal examples and nutrition references
scorer/         Evaluation runner and expected-value calculations
results/        Generated scorecards
lab/            Experiments and supporting utilities
docs/           Design and engineering notes
```

## Development

This project uses Deno and TypeScript.

```bash
# Configure the local environment using the example file
cp .env.example .env

# Run a small evaluation
npx deno task score --limit 10

# Run the full practice set
npx deno task score

# Run tests
npx deno task test
```

The scorer requires the configured model and nutrition-data API credentials. See `.env.example` for the expected variable names.

## Current status

Grain Engine is an evolving applied-AI engineering project. The evaluation harness and pipeline experiments are part of the active work; the production integration and standalone engine workspace are not represented here as a completed migration.

## Built with

<div align="center">

`TypeScript` · `Deno` · `LLM workflows` · `Retrieval` · `Evaluation` · `Deterministic computation`

</div>
