---
type: paper
title: "2023 Paper Notes on 《SeeChart: Enabling Accessible Visualizations Through Interactive Natural Language Interface For People with Visual Impairments》: How Do People Who Can't See Charts \"Read\" Them?"
date: 2026-11-29
categories: [Paper, HCI, Accessibility]
excerpt: Charts on the web are almost a blank for visually impaired users. How does SeeChart use natural language summaries and keyboard navigation to let them explore the data inside a chart too?
---

> Written between: 2026-09-23 – 2026-11-29

**Original paper**: [SeeChart: Enabling Accessible Visualizations Through Interactive Natural Language Interface For People with Visual Impairments](https://arxiv.org/pdf/2302.07742) (Md Zubair Ibne Alam, Shehnaz Islam, Enamul Hoque, IUI 2023)

## Introduction

The web is full of charts, but visually impaired users have a hard time understanding them through a <span data-term="screen-reader">screen reader</span>.

The authors therefore propose SeeChart, a system that helps visually impaired users understand charts through natural language summaries, keyboard shortcut interaction, voice search, and more.

## Methodology

1. <span data-term="semi-structured-interview">Semi-structured interviews</span> with 15 visually impaired users[^1] to understand their needs and challenges
2. Design SeeChart based on those needs
3. Have a different group of visually impaired users (14 people) try SeeChart, then gather feedback through short interviews

### Needfinding

Participants were asked open-ended questions about their experiences, challenges, and needs when reading charts:

1. How do you usually make sense of charts in documents or on web pages?
2. Is understanding data visualizations important to you?
3. Does <span data-term="alt-text">alt text</span> help you understand charts?
4. Do you use any specific tools to help you understand data visualizations?
5. What features would you want in a visualization tool?

The <span data-term="semi-structured-interview">semi-structured interviews</span> were held over video calls, each about 40–45 minutes, and every participant received $20 as compensation.

The team processed the interview transcripts and notes taken during the interviews with <span data-term="open-coding">open coding</span>, followed by <span data-term="thematic-coding">thematic analysis</span>.

### Current Difficulties

#### Alt Text Lacks Information

Chart <span data-term="alt-text">alt text</span> usually states only a vague topic, missing key information like the chart type, what each axis represents, patterns, trends, and outliers, leaving participants feeling deprived of information.

#### Data Sonification

Tools that present data as sound can't convey exact values. One participant said, "Different points make different tones, but it can't tell me the actual number." Prior research also notes that <span data-term="sonification">sonification</span> tends to cause <span data-term="cognitive-load">cognitive load</span>.

#### Difficulty Reading and Using Data Tables

Visually impaired users step through the title and column names with the arrow keys before finally reaching the data values. Participants said that with a <span data-term="screen-reader">screen reader</span> it's hard to keep track of which cell they're in and which column it belongs to, and hard to remember it all.

When they want to filter data or find information in a large dataset, they often have to ask someone else for help.

### Interview Suggestions

1. Visualization descriptions shouldn't be too long, or they cause <span data-term="cognitive-load">cognitive load</span>; users should be able to control summary length
2. Provide cues so users can confirm where they are, such as telling them they've reached the start or end of the chart

## System Design

### Design Principles

The principles were distilled from user needs and form the foundation of SeeChart:

1. Access data through intuitive navigation: users can move through the chart's data points with the arrow keys, the system reads out each value and its related attributes, and users know whether they're at the start, middle, or end of the chart
2. Provide chart details: the tool should notify users when it detects a chart on the page; if they want to explore further, they can get more detailed information through keyboard shortcuts
3. Interactively select regions of interest in the chart: users can select a range of data, get immediate feedback while selecting, and generate a summary of that range
4. Give more control over the amount of information: users can choose the summary length, and the system provides a concise text summary of the chart's content and key points; summaries can be heard sentence by sentence and paused or skipped when needed, so users can take in the information without <span data-term="cognitive-load">cognitive load</span>
5. Keep interaction learnable and consistent: the interface should be intuitive and reuse familiar shortcuts, with a small, carefully chosen set of shortcuts for interacting with the visualization

### System Modules

#### Visualization Deconstructor

Data extraction: parses values, graphical elements, and the mapping between data and visual attributes from SVG charts.

SeeChart builds the Visualization Deconstructor as a Chrome extension that injects JavaScript to detect SVG charts on a web page and extract the underlying data and visual encodings:

- **D3.js**: uses an existing D3 deconstructor to analyze the relationship between data values and graphical attributes and recover the visual encoding
- **Highcharts**: extracts data and axis information using the specific class names on SVG elements
- **When data labels are missing**: infers the original data values from the shapes' bounding boxes, axis ticks, and scales
- **Supported charts**: bar charts, line charts, and pie charts

The overall flow is to parse the SVG code structure, extract or compute the chart's data and visual encodings, and hand them to the later modules to generate summaries and rebuild the UI.

#### Natural Language Description Generator

Generates a text summary of the chart automatically from the parsed information. To make the summary accurately express the chart's content, generation follows Reiter's <span data-term="natural-language-generation">natural language generation (NLG)</span> architecture.

It first defines which content matters in a chart description, in four levels:

1. Elemental and encoded properties, such as chart type, title, and axis labels
2. Statistical concepts and relations, such as extrema, comparisons, and correlations
3. Perceptual and cognitive phenomena, such as trends and patterns
4. Contextual and domain-specific insights

The system focuses on levels 2 and 3 and doesn't handle level 4: level 4 is technically more challenging, and it isn't a primary need for visually impaired users.

NLG runs in four stages:

1. **Analyze the data and visual encodings**: identify variables and analyze trends by slope
2. **Rank insights**: order them by importance, using a simple measure, how often an insight appears in chart summaries; bar charts emphasize extrema and value comparisons, line charts emphasize trends
3. **Document planning**: decide the content and structure of the summary, including basic chart information
4. **Microplanning and realization**: for each message type, randomly pick one of the matching templates to produce a sentence

#### User Interface

Rebuilds the chart: integrates the text summary and offers interactions such as selection, navigation, and browsing.

## Findings

The results show this interactive approach can help visually impaired users get information from charts.

1. Interviews identified key needs visually impaired users have when understanding charts
2. Designed and built SeeChart, combining <span data-term="natural-language-generation">natural language generation</span> algorithms with interactive chart navigation to help visually impaired users explore and analyze charts
3. A user study examined how well the tool actually works

## Post-Use Study

The questions the user study set out to answer, alongside an analysis of behavior logs:

1. How do system-generated summaries perform compared with human-written ones?
2. How do participants rate SeeChart on subjective measures (whether it's useful, whether it's easy to use)?
3. How does the interactive summary feature compare with manually checking each data point?
4. How can future development improve?

### Study Design

A 2 × 2 × 2 <span data-term="within-subject-design">within-subjects design</span>:

| Variable | Levels |
| --- | --- |
| Independent: chart type | Single-series bar chart, multi-series line chart |
| Independent: summary type | Template-generated, human-written |
| Independent: task type | Task A, Task B[^2] |
| Dependent | Task completion time (s), accuracy (%) |

Each participant repeated each condition twice, for 16 tasks in total, with <span data-term="counterbalancing">counterbalancing</span> to reduce <span data-term="order-effect">order effects</span>. The study collected 224 data points (14 participants × 2 × 2 × 2 × 2 repetitions).

### Procedure

Participants[^3] first filled out a questionnaire, then went through a tutorial, then freely used SeeChart for 10–15 minutes to get familiar with it before the actual tasks began. After the tasks, they rated SeeChart on a 5-point <span data-term="likert-scale">Likert scale</span> and finished with a short interview.

The whole session ran over video, with participants using SeeChart in the Chrome browser.

### Results

- Template summaries led to shorter task completion times, with both a smaller <span data-term="mean-standard-deviation">mean and standard deviation</span> than human-written summaries (M = 67.06 s, SD = 10.93 vs. M = 94.39 s, SD = 13.83), a significant difference (p < .0005); task type had no significant effect on completion time
- Accuracy was also higher with template summaries than with human-written ones (94.79% vs. 88.54%)
- On Task B, the interactive summary was 37.98% faster than checking points one by one (p < .005)
- Accuracy on Task A was lower than on Task B
  - Reason: Task A requires going through every data point and remembering the values, a heavier <span data-term="cognitive-load">cognitive load</span>
- Bar charts were 18.34% faster than multi-series line charts, with fewer errors
- All participants agreed SeeChart is useful and would recommend it to others

### Log Analysis

- 67% of participants listened to the summary first, then looked at the data
- 83.74% found the default speech rate too slow and sped up playback
- Summaries came in short, medium, and long: everyone listened to the medium one, 34% listened to the short one, and only 13% listened to the long one; presumably short and medium were enough to answer the questions

## Limitations

The subjective feedback collected was limited, using only a few simple <span data-term="likert-scale">Likert scale</span> items asking whether the tool was useful and easy to use, rather than standard questionnaires like <span data-term="sus">SUS</span> or <span data-term="nasa-tlx">NASA-TLX</span>.

A controlled lab setting lacks realistic use. The authors suggest releasing SeeChart as a Chrome extension and running an online <span data-term="longitudinal-study">longitudinal study</span>.

## Conclusion & Future Directions

- A quick search feature (e.g., looking up extrema or averages) has since been integrated as voice search in a later version
- It currently supports common charts; the authors hope to analyze more complex charts in the future
- Switching to deep learning architectures like Transformers for summary generation has the drawback of hallucinations and factual errors, while participants care more about the factual accuracy of summaries

## Reading Notes

On study design, although there were only 14 participants, the <span data-term="within-subject-design">within-subjects design</span> had each person repeat 16 tasks, adding up to 224 data points, and the participant pool was clearly targeted at visually impaired users.

Compared with [the user study for my graduation project CodePulse](/articles/code-pulse-user-study), the two ran into quite a few of the same problems:

- **Information load**: in CodePulse's feedback survey, "too much information to handle" was one of the lower-rated items, and I used that feedback to change when the pseudocode panel appears; SeeChart instead lets users choose the summary length, and its logs show most people stuck with short or medium
- **Comparison condition**: CodePulse used a single-group pre/post test with no control group; SeeChart's within-subjects design compares template summaries against human-written ones
- **Subjective vs. objective measures**: CodePulse showed me that "feeling confident" isn't the same as "learning well"; SeeChart measured completion time, accuracy, and subjective ratings, but the subjective part was only a few simple <span data-term="likert-scale">Likert scale</span> self-ratings asking whether it was useful and easy to use
- **Tutorial**: SeeChart's participants went through a full tutorial and 10–15 minutes of free use before the actual tasks, something I never thought about when designing CodePulse's procedure; but I'm not sure whether explaining things up front affects <span data-term="cognitive-load">cognitive load</span> and the subjective scores
- **Behavior logs**: during CodePulse testing, some people fell asleep or didn't stay within the intended scope, which made the study less rigorous; SeeChart logged actual behavior like playback speed and summary length, an angle I never considered when analyzing my own platform

[^1]: 9 women and 6 men, aged 45–55, blind from birth

[^2]: Task A is finding an extremum; Task B is finding an extremum after filtering

[^3]: 7 women and 7 men, aged 35–65, all from North America, all with experience using screen readers (JAWS, NVDA)
