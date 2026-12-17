# Trademark and Derivative-Works Notice (NOTICE)

中文 | **English**

This file explains three things: who owns the rights to the names and character imagery, what this project is, and where this project's license does and does not reach.

## Table of Contents

- [1. Rights to the Names and Character Imagery](#1-rights-to-the-names-and-character-imagery)
- [2. This Project Is an Unofficial Community Index](#2-this-project-is-an-unofficial-community-index)
- [3. Links Only, No Redistribution of Material](#3-links-only-no-redistribution-of-material)
- [4. Scope of the License](#4-scope-of-the-license)
- [5. Infringement and Takedown Notices](#5-infringement-and-takedown-notices)
- [6. Notes for Entry Authors](#6-notes-for-entry-authors)

---

## 1. Rights to the Names and Character Imagery

Luo Tianyi (「洛天依」) is a virtual singer owned by **Shanghai Henian Information Technology Co., Ltd. (Vsinger)**.

All rights to the character-related material below belong to the respective rights holders, and this project **claims no rights of any kind**:

| Material | Rights holder |
| --- | --- |
| Names and trademarks such as "Luo Tianyi" (「洛天依」), "Tianyi" (「天依」), and "Vsinger" | Shanghai Henian Information Technology Co., Ltd. (Vsinger) |
| Character imagery, character art, models, and design materials | The same, and the respective licensed authors |
| Official voice sources, singing voicebanks, and instrument timbres | The same |
| Officially released songs, MVs, and video material | The same and the respective copyright holders |
| Third-party fan works (models, retuned covers, illustrations, music) | Their respective authors, as declared by their own repositories or works |

This project mentions these names in documentation and data for **reference and description only** (nominative use). It implies no authorization, partnership, approval, or endorsement of any kind.

## 2. This Project Is an Unofficial Community Index

- This project is an **unofficial** community project, organized by community maintainers on their own initiative;
- It has **no affiliation** with Shanghai Henian Information Technology Co., Ltd. (Vsinger) or Luo Tianyi's official operations team. It is not officially authorized, not officially endorsed, and does not represent the official position;
- Every judgment in this project (inclusion, exclusion, rejection, categorization, description) is the opinion of community maintainers, not an official statement;
- This project **does not use** official artwork (character art, models, icons, logos) as its own visual assets, and does not use the official character to identify the project;
- If official staff do take part or the rights holder makes an official statement in the future, it will be recorded explicitly in this file; until then, nothing is implied.

## 3. Links Only, No Redistribution of Material

This project works by **indexing**, not by **distributing**:

| What this project does | What this project does not do |
| --- | --- |
| Records a repository's `full_name`, description, stars, language, and last commit time | Does not mirror, package, or rehost any repository's code or assets |
| Generates links to repository home pages | Does not provide proxied downloads or host any files |
| Describes a repository's purpose in one sentence | Does not copy READMEs in full or rehost screenshots |
| Records the **location** of relevance evidence (file paths, quoted README passages) | Does not reproduce other people's documentation wholesale |

Entry information comes from the public GitHub API and each repository's own public content. The code, models, audio, images, and other assets of every repository are **governed by that repository's own license and the author's statements** — this project does not stand in for upstream licensing, and makes no guarantee about upstream licensing status.

Before downloading or using any listed repository, you should therefore read that repository's LICENSE and the author's statements yourself. **Being listed does not mean you are licensed to use it.**

## 4. Scope of the License

This repository's MIT license (see [LICENSE](LICENSE), Copyright (c) 2026 洛天依开源社区) **covers only this project's own code and data files**.

| Covered (MIT applies) | Not covered (MIT does not apply) |
| --- | --- |
| Generation, validation, and scraping scripts under `scripts/` | Code from any third-party repository (under its own license) |
| Tests under `tests/` | Models, audio, illustrations, and fonts from any third-party repository |
| Data files and category definitions curated by this project under `data/` | All rights related to the "Luo Tianyi" name and character imagery |
| This project's Markdown documentation | Third-party fan works (per each author's statements) |

A note on `data/`: fields such as `full_name`, `stars`, `language`, and `pushed_at` are public GitHub metadata, which this project only collects and organizes; `desc` and `category` are written or determined by this project's maintainers and are covered by the MIT license.

When you redistribute a copy of this project, please keep this file and LICENSE, so that recipients can see exactly where the boundary lies.

## 5. Infringement and Takedown Notices

### 5.1 If You Are a Rights Holder

If you believe an entry infringes your rights (including your rights as the author of a fan work), please notify us through one of the following channels:

| Channel | Purpose |
| --- | --- |
| The repository's `Security` tab -> `Report a vulnerability` (private GitHub report) | Preferred; you may attach evidence and material you do not want made public |
| A direct message to any maintainer (list in section 7 of [docs/GOVERNANCE.md](docs/GOVERNANCE.en.md)) | Alternative channel |
| A public issue (limited to ordinary entry problems that involve no privacy concerns) | Use the `report-correction.yml` template |

Please include as much of the following as you can: the entry's address, the basis of your rights (authorship, a license document, or an official statement), and the action you want (remove the entry / change the description / add attribution).

### 5.2 Our Commitment

1. **Remove first, verify later**: on receiving a notice we immediately remove the entry from the README and from `listed.json` (status set to `excluded` or `rejected`, reason `rights-takedown`), without requiring the rights holder to prove their rights first and without public argument;
2. **Keep a record**: append an `action: "rights-takedown"` record to `data/state/changelog.jsonl`;
3. **No resurrection**: taken-down entries are never re-proposed by automation — the same "never re-propose" rule for listed / excluded / rejected applies;
4. **Restoration**: only after the rights holder explicitly withdraws the request or provides a licensing explanation, and only after review.

### 5.3 If You Are an Entry Author and Object to Being Listed

You have the right to ask for your repository's entry to be removed. Direct-message a maintainer, or open an issue in the repository (just "request removal of my entry + repository address"); we will remove it after verifying ownership, and we will not ask why.

## 6. Notes for Entry Authors

Being listed means:

- your repository will be seen by more people interested in the topic;
- its public metadata (name, description, stars, language, last commit time) will be recorded in `data/entries/listed.json`;
- we do not copy your code or assets, and we do not assert any licensing status on your behalf;
- entry descriptions are written by maintainers; if you would like yours rewritten, open an issue and we will adopt accurate, plain wording;
- if your repository is later archived, made private, or deleted, the entry will be marked `excluded` rather than left in the list as a dead link.

Being listed does **not** mean:

- this project makes any quality guarantee about your project;
- this project claims that your project is officially authorized;
- your project gains any endorsement from Vsinger or from this project as a result.

---

Related documents: [Contributing guide](docs/CONTRIBUTING.en.md) · [Inclusion criteria](docs/CRITERIA.en.md) · [Governance rules](docs/GOVERNANCE.en.md) · [Code of conduct](docs/CODE_OF_CONDUCT.en.md) · [Security policy](docs/SECURITY.en.md)
