# Interactive Search System

## Project Overview

The final project for an Information Retrieval course, a team system project that extends the programming assignments. The first two assignments built an <span data-term="inverted-index">inverted index</span> from a WARC web collection (35,011 documents) and a search engine supporting boolean, phrase, and wildcard queries with <span data-term="tf-idf">TF-IDF</span> and <span data-term="bm25">BM25</span> ranking. That engine returned results, but it wasn't very useful yet:

| Problem with HW2                                                     | Our approach                         |
| -------------------------------------------------------------------- | ------------------------------------ |
| Literal matching only: searching footwear misses pages that only say shoe | Semantic retrieval, hybrid ranking |
| Users can't tell the system which results are right                  | Relevance feedback, query expansion  |
| Different meanings get mixed: is mercury the car brand or the element? | Result clustering, scatter plot    |
| No way to tell which ranking works better                            | Relevance judgments, evaluation metrics |

A team of four, each owning one module:

| Module                                   | Scope                                                        |
| ---------------------------------------- | ------------------------------------------------------------ |
| Semantic retrieval & integration (mine)  | Semantic ranking, hybrid ranking, web app integration        |
| Relevance feedback & query expansion     | Rocchio, pseudo-relevance feedback, expansion-term suggestions |
| Result clustering & visualization        | k-means and hierarchical clustering, cluster labels, 2D scatter plot |
| Evaluation & language model              | Query design, relevance judgments, metrics, language-model retrieval |

## Architecture

<figure>
  <img src="/images/projects/ir-search-system/architecture.png" width="2820" height="1160" alt="System architecture diagram: the WARC collection of 35,011 documents is built into both an inverted index and semantic vectors, which feed TF-IDF/BM25 and semantic ranking inside a ranking block; the two merge into hybrid ranking and produce search results. Results go to clustering with a 2D scatter plot, while the user's thumbs up/down and related terms go to relevance feedback and query expansion, which rewrites the query and sends it back to ranking. Ranking output also goes to evaluation and the language model" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Documents are built into both an inverted index and semantic vectors; results can be clustered, and user feedback rewrites the query for another search</figcaption>
</figure>

- **Language**: Python (sentence-transformers, numpy, scipy, nltk)
- **Web interface**: Python's standard-library `http.server`
- **Preprocessing**: lowercasing, stopword removal, Porter stemming

## Semantic Retrieval and Hybrid Ranking

### Why Semantic Retrieval

<span data-term="tf-idf">TF-IDF</span> and <span data-term="bm25">BM25</span> compare words: a document only scores if it contains the query's words. Search for footwear, and pages that only say shoe or boot score 0 and never show up. Semantic retrieval compares meaning: <span data-term="sentence-embedding">text is turned into vectors</span> so that similar meanings get similar vectors, and results are ranked by <span data-term="cosine-similarity">cosine similarity</span>.

<div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: flex-start;">
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/footwear-bm25.png" width="1100" height="880" alt="Top BM25 results for footwear: Footwear, Ariat International, Yahoo! Asia Directory > Fashion and Beauty > Footwear, SOF Sole Nubuck & Suede Care Kit, and so on, each snippet with the word footwear highlighted" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">BM25: only pages containing the word footwear</figcaption>
  </figure>
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/footwear-semantic.png" width="1100" height="880" alt="Top semantic results for footwear: Yahoo! Asia Directory Footwear, Wigwam socks, a BOGS winter boot, a Garmont outdoor casual shoe, and Vasque hiking boots and trail running shoes, with related-term suggestions campmor, shoe, midsole, vasque, outsole" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">Semantic: hiking boots and trail running shoes show up too</figcaption>
  </figure>
</div>

For footwear, 7 of semantic retrieval's top 10 are pages BM25 can't find at all (they never use the word footwear), and the two top-10 lists share only one document.

### Approach

- **Model**: `all-MiniLM-L6-v2`, a small model that runs on CPU.
- **Offline (once)**: the model reads at most 256 tokens, so each document contributes only its title plus the first 200 words of its body. These are <span data-term="sentence-embedding">encoded as normalized vectors</span> and saved along with a document ID lookup table. All 35,011 documents take about 13 minutes.
- **Online (each search)**: the query is encoded, compared with every document vector by <span data-term="cosine-similarity">cosine similarity</span>, and the top documents are mapped back to their IDs.

### Hybrid Ranking

<span data-term="bm25">BM25</span> is good at exact word matching, while semantic retrieval handles synonyms and paraphrases, so we combine them:

- Score = α × BM25 + (1−α) × semantic (α = 1 is pure BM25, α = 0 is pure semantic).
- BM25 and semantic search each contribute their top 100 to a candidate pool (up to 200 documents). Each side's scores are normalized to 0–1 as (score − 100th score) ÷ (1st score − 100th score); a document outside the other side's top 100 gets 0 there.
- Comparing α from 0 to 1 against the relevance judgments, α = 0.7 gave the best <span data-term="ndcg">nDCG@10</span> (0.766).

<span data-term="hybrid-search">Hybrid ranking</span> doesn't improve every query; it's better on average. For mind's organ (meaning the brain), α = 0.7 leans toward BM25, so the top 3 are still BM25 results that happen to contain mind's but have nothing to do with the brain, and the brain-related pages that semantic search found rank below them.

## Relevance Feedback and Query Expansion

### Rocchio Relevance Feedback

Users mark results 👍/👎 and search again, and the system updates the query vector: q' = α·q + β·mean(relevant) − γ·mean(non-relevant), with α = 1.0, β = 0.75, γ = 0.15. Document vectors are length-normalized before averaging, and terms with weight ≤ 0 are dropped. Marks accumulate across rounds, and each round is recomputed from the original query.

<figure>
  <img src="/images/projects/ir-search-system/feedback-after.png" width="1100" height="880" alt="Results for mercury after feedback: a notice says 2 documents were marked relevant and 2 non-relevant, results were re-ranked by tfidf cosine, and the highest-weighted added terms include newmoa, imerc, vermont, and hampshir; the top results are now EPA NE: Federal Facilities - Mercury, NEWMOA, and New England EPA pages" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">For mercury, marking pollution pages 👍 and car pages 👎 pushes every car page out of the top results, leaving them focused on mercury pollution</figcaption>
</figure>

Limitation: <span data-term="rocchio">Rocchio</span> works on <span data-term="tf-idf">TF-IDF</span> term vectors, so results after feedback are always re-ranked by TF-IDF; it can't be applied directly to semantic ranking.

### Pseudo-Relevance Feedback and Expansion-Term Suggestions

|                      | Pseudo-relevance feedback (PRF)                                  | Expansion-term suggestions                                       |
| -------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Method**           | A first TF-IDF search; the top 3 results are assumed relevant and Rocchio rewrites the query for a second search | 5 related terms picked from the top 10 results by TF-IDF weight, with a boost for WordNet synonyms; one click adds a term to the query |
| **Avoiding drift**   | Very common terms are excluded, keeping at most 50 terms         | A term must appear in at least 2 documents                       |

<figure>
  <img src="/images/projects/ir-search-system/expand-terms.png" width="1100" height="330" alt="The search interface for jaguar with 109 hits; related-term suggestions from the top 10 results are porsche, cadillac, kia, rover, mazda" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">For jaguar, the suggestions are all car brands; one click narrows the query toward the car meaning</figcaption>
</figure>

## Result Clustering and Visualization

The top 100 results are clustered with either <span data-term="k-means">k-means</span> or <span data-term="agglomerative-clustering">hierarchical clustering</span>:

1. <span data-term="tf-idf">TF-IDF</span> vectors are fetched by document ID from the feedback module and length-normalized. Clustering uses the whole page by default, or optionally only the 15 words on either side of each query term.
2. The <span data-term="silhouette-score">silhouette score</span> is computed for k = 2–6, and the highest one sets the automatic number of clusters.
3. Each cluster is labeled with the 3 highest-weighted terms at its centroid; candidates must be alphanumeric and not purely numeric.
4. The web page shows a 2D scatter plot from a <span data-term="pca">PCA</span> projection; clicking a point opens that document.

The figures below cluster the same query, mercury, with each method, separating meanings like cars, the planet, and pollution. Hierarchical clustering uses scipy's `linkage` and `fcluster`, while k-means is written from scratch in numpy. Every cluster must hold at least 5% of the top N documents. If the best silhouette score is below 0.05, or no valid k exists, the results are treated as having no clear clusters rather than being split by force.

<div style="display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; align-items: flex-start;">
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/search-cluster.png" width="1100" height="800" alt="The web interface searching for mercury: a query box with dropdowns for ranking scheme, result count, clustering method, clustering context, and number of clusters; related-term suggestions epa, mgmt, performace, vermont, facility; a cluster sidebar listing 6 k-means clusters such as tires automobile vacuum (24) and mercury earth weather (23); and a 2D scatter plot of the clustered documents" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">k-means: 6 clusters chosen automatically, silhouette 0.46</figcaption>
  </figure>
  <figure style="flex: 1 1 320px; min-width: 0; margin: 0;">
    <img src="/images/projects/ir-search-system/cluster-hier.png" width="1100" height="800" alt="Hierarchical (average linkage) clustering for mercury: the top 100 documents form 3 clusters, mazda gmc chrysler (54), epa enforcement tribal (23), and mercury research weather (23), with silhouette 0.29 and a matching 2D scatter plot" style="display: block; width: 100%; height: auto;" />
    <figcaption style="text-align: center;">Hierarchical: 3 clusters chosen automatically, silhouette 0.29</figcaption>
  </figure>
</div>

Comparing the two methods for k = 2–4: k-means has higher silhouette scores and more evenly sized clusters (a smaller largest-cluster share), while hierarchical clustering is slightly more stable (ARI) when 20% of documents are randomly removed and the results re-clustered.

## Evaluation and Results

### Setup

- **Queries**: 25 natural-language queries: 5 ambiguous (java, jaguar, apple, mercury, python), 8 synonym, and 12 general.
- **Pooling**: the top 20 from each method were merged, for 1,582 relevance judgments.
- **Judgments**: graded 0/1/2; navigation pages, error pages, and login pages are always 0, and all labels were cross-checked for consistency.
- **Metrics**: P@10, MAP, and <span data-term="ndcg">nDCG@10</span>. We also implemented language-model retrieval (query likelihood with Dirichlet smoothing) as a baseline.

### Results

| Method                          | P@10     | MAP      | nDCG@10  |
| ------------------------------- | -------- | -------- | -------- |
| TF-IDF                          | 0.58     | 0.38     | 0.40     |
| tfidf-raw                       | 0.74     | 0.51     | 0.64     |
| BM25                            | 0.81     | 0.58     | 0.69     |
| Language model                  | 0.80     | 0.55     | 0.67     |
| Pseudo-relevance feedback (PRF) | 0.53     | 0.35     | 0.41     |
| Semantic only                   | 0.71     | 0.43     | 0.62     |
| **Hybrid (α = 0.7)**            | **0.87** | **0.69** | **0.77** |

<span data-term="bm25">BM25</span> is the best of the four basic methods; <span data-term="hybrid-search">hybrid ranking</span> is best on all three metrics, beating pure BM25 (0.694) by 0.072 <span data-term="ndcg">nDCG@10</span> and pure semantic (0.623) by 0.143.

By query type, hybrid ranking has the best nDCG@10 in all three groups:

| Query type          | BM25 | Semantic only | Hybrid (α = 0.7) |
| ------------------- | ---- | ------------- | ---------------- |
| Ambiguous (5)       | 0.77 | 0.73          | **0.83**         |
| Synonym (8)         | 0.72 | 0.55          | **0.78**         |
| General (12)        | 0.64 | 0.63          | **0.73**         |

> Caveats: α was chosen on the same judgments used for evaluation, so these numbers are optimistic. Unjudged documents count as non-relevant, and 13% of <span data-term="pseudo-relevance-feedback">PRF</span>'s top 10 were unjudged. The ambiguous group has only 5 queries, so its gaps are only indicative.

## Conclusions and Limitations

- **Relevance feedback and query expansion**: users can refine ambiguous queries step by step with 👍/👎 and related-term suggestions.
- **Semantic retrieval and hybrid ranking**: encoding documents with a model and combining it with <span data-term="bm25">BM25</span> recovers pages that use different words for the same meaning.
- **Result clustering and visualization**: automatic cluster selection with both <span data-term="k-means">k-means</span> and <span data-term="agglomerative-clustering">hierarchical clustering</span> lets users browse results by topic from the scatter plot.
- **Evaluation**: a pooled judgment set covering ambiguous, synonym, and general queries, used to compare every method on several metrics.

Limitations:

1. Evaluation relies on subjective human judgments, which limits how far the conclusions go.
2. Clustering depends on the data; some queries can't be clustered, or cluster poorly.
3. The semantic model has an input length limit, so long documents are truncated to their opening.
