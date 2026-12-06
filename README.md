# VerdantGraph AI
### Where Botanical Knowledge Connects.

## Overview

VerdantGraph AI is an AI-assisted botanical knowledge discovery platform designed to connect regional plant names, traditional knowledge, and scientific botanical identities.

Across India, plants are known by different names depending on language, region, and cultural context. This creates two major challenges: a single plant may have multiple names, while the same name may refer to different plant species.

VerdantGraph AI aims to address these challenges through interactive knowledge graph visualization, botanical name exploration, contextual disambiguation, and a conversational assistant.

## Problem Statement

Botanical information is often distributed across different languages, regional naming systems, and scientific databases. This makes it difficult to identify relationships between traditional plant names and their corresponding botanical identities.

The platform focuses on two key challenges:

- **One Plant, Many Names:** A single botanical species may have multiple regional, traditional, and scientific names.
- **One Name, Many Plants:** The same common or regional name may refer to different botanical species depending on the context.

## Proposed Solution

VerdantGraph AI provides an interconnected platform for exploring botanical names and their relationships.

It combines interactive graph visualization, plant-name search, contextual exploration, and evidence-oriented information to help users understand possible connections between traditional and scientific botanical knowledge.

## Key Features

**Interactive Knowledge Graph**
- Visualizes relationships between plant species, names, languages, regions, and evidence.
- Supports node selection, connected-node exploration, zooming, and graph navigation.
- Provides focused and expanded graph views.

**Botanical Name Search**
- Supports exploration using scientific and common plant names.
- Demonstrates regional name searches across multiple Indian languages.
- Displays possible botanical interpretations for searched names.

**Contextual Name Disambiguation**
- Demonstrates cases where a single name may correspond to multiple plant species.
- Presents alternative interpretations rather than automatically assuming a single identity.

**Botanical Information Panel**
- Displays scientific names and classification details.
- Presents associated names and contextual information.
- Includes provenance and verification indicators in the demonstration.

**Sprout – Conversational Botanical Assistant**
- Provides an interactive conversational interface.
- Helps users explore botanical information through suggested questions and contextual responses.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI Styling | Tailwind CSS |
| Graph Visualization | Cytoscape.js |
| Backend and API | Python, FastAPI, Pydantic |
| Knowledge Graph Database | Neo4j |
| Name Matching | RapidFuzz |
| Natural Language Processing | spaCy |
| Document Processing | PyMuPDF |
| Testing | Pytest, Vitest, Playwright |
| Data Validation | Source manifests, licence checks, provenance tracking |

*The technology stack represents the broader project architecture. Some backend and data-processing components are planned for integration and are not part of the current frontend demonstration.*

## Installation and Setup

### Prerequisites
- Node.js
- npm

### Clone the Repository

```bash
git clone https://github.com/BabyShaliniHub/vgt.git
```

### Navigate to the Project Directory

```bash
cd vgt
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

## Current Implementation Status

The current release is an interactive frontend prototype demonstrating the core concept and intended user experience of VerdantGraph AI.

Implemented in the prototype:
- Botanical search interface.
- Interactive knowledge graph.
- Contextual plant information panel.
- Plant-name ambiguity demonstration.
- Sprout conversational interface.
- Responsive user interface.

**Data Transparency:** The current demonstration uses illustrative local data. Regional name mappings, relationships, and demo provenance have not yet been established as a fully validated botanical dataset. Sprout currently uses local rule-based responses and is not connected to a live external AI service.

## Future Enhancements

- Integration of the Python FastAPI backend.
- Connection to the Neo4j botanical knowledge graph.
- Incorporation of validated botanical records from reliable sources.
- Improved multilingual plant-name recognition and disambiguation.
- Expanded source-backed evidence and provenance tracking.
- Enhanced AI capabilities for the Sprout assistant.

## Vision

VerdantGraph AI aims to bridge the gap between traditional botanical knowledge and structured scientific information.

By connecting plant names, languages, regions, and botanical identities, the platform envisions a more accessible and interconnected approach to discovering and exploring India's botanical heritage.

---

**VerdantGraph AI**  
*Where Botanical Knowledge Connects.*
