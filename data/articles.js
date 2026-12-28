/* ==========================================================================
   MIA AI Team — Complete Technical Articles Content
   Migrated in full from https://mia-ai-team.github.io/
   ========================================================================== */

window.MIA_ARTICLES = {
  "knowledge-distillation": {
    author: "Mohamed Hisham",
    authorUrl: "https://github.com/Mohamedh0",
    license: "CC BY 4.0",
    toc: [
      { id: "kd-other", label: "Other Compression Techniques" },
      { id: "kd-knowledge", label: "Knowledge: What We Transfer" },
      { id: "kd-schemes", label: "Distillation Schemes: How We Train" },
      { id: "kd-arch", label: "Teacher–Student Architectures" },
      { id: "kd-algos", label: "Distillation Algorithms" },
      { id: "kd-self", label: "A Deeper Look at Self-Distillation" },
      { id: "kd-conclusion", label: "Conclusion & References" }
    ],
    bodyHtml: `
      <p>Have you ever wondered how a huge AI model that needs a rack of GPUs can end up running on your phone? Well, one of the key tricks is called <strong>Knowledge Distillation</strong>. It transfers the knowledge learned by a large, high-performing model, known as the <strong>teacher</strong>, into a smaller and more efficient model, called the <strong>student</strong>.</p>
      <p>This matters most when deploying models on resource-constrained edge devices such as surveillance cameras, mobile phones, and IoT hardware, where memory, power, and computation are limited. In many real-world scenarios we have a cumbersome model with excellent accuracy that is unsuitable for deployment, or a small model that runs efficiently but suffers from low accuracy. Knowledge Distillation bridges this gap by letting the student mimic the behavior and output distributions of the teacher, much like how humans learn by observing and imitating experts.</p>
      <p>By learning from the teacher, the student can achieve competitive and sometimes even superior performance while remaining lightweight and fast. This makes Knowledge Distillation an essential technique for model compression, accuracy enhancement, and real-world AI deployment.</p>

      <h3 id="kd-other">Other Compression Techniques</h3>
      <p>Distillation is not the only way to shrink a model. Here are the other main families of compression and acceleration techniques:</p>
      <div class="article-mini-grid">
        <div class="article-mini-card">
          <h4>Parameter Pruning &amp; Sharing</h4>
          <p>Remove inessential parameters without a significant effect on performance. Further divided into quantization, binarization, structural matrices, and parameter sharing.</p>
        </div>
        <div class="article-mini-card">
          <h4>Low-Rank Factorization</h4>
          <p>Identify redundant parameters using matrix and tensor decomposition.</p>
        </div>
        <div class="article-mini-card">
          <h4>Transferred Compact Filters</h4>
          <p>Remove inessential parameters by transferring or compressing convolutional filters.</p>
        </div>
      </div>
      <p>Now let’s dive into knowledge distillation itself. A distillation system is made of three key components:</p>
      <ul>
        <li><strong>Knowledge:</strong> what we transfer</li>
        <li><strong>Distillation algorithm:</strong> how we transfer it</li>
        <li><strong>Teacher–Student architecture:</strong> who is involved</li>
      </ul>

      <h3 id="kd-knowledge">Knowledge: What We Transfer</h3>
      <p>The type of knowledge we take from the teacher is critical to how well the student learns. The traditional (“vanilla”) approach uses the teacher’s logits (its output probabilities) as the main source of knowledge, but many other forms of information can help the student too. Broadly, we can take knowledge from three places in the teacher: <strong>response-based</strong>, <strong>feature-based</strong>, and <strong>relation-based</strong> knowledge.</p>

      <h4>1. Response-Based Knowledge</h4>
      <p>Response-based knowledge is the neural response of the last output layer of the teacher. The student directly tries to mimic the teacher’s predictions, and this is the classical approach from Hinton et al. (2015).</p>
      <div class="math-block">$$L_{\\text{ResD}}(z_t, z_s) = \\mathcal{L}_R(z_t, z_s)$$</div>
      <p>Where $z_t$ is the teacher’s logits, $z_s$ is the student’s logits, and $\\mathcal{L}_R$ is a divergence function, usually the KL divergence.</p>
      <blockquote class="article-callout">
        <strong>What’s KL Divergence?</strong><br/>
        The Kullback–Leibler (KL) divergence measures how different one probability distribution is from another. The more the student’s distribution differs from the teacher’s, the larger the loss.
      </blockquote>
      <p>Response-based knowledge can be used for different kinds of predictions. For example, in object detection the response may contain the logits together with the offsets of a bounding box, and in landmark localization the teacher’s response may include a heatmap for each landmark.</p>

      <h5>Soft Targets</h5>
      <p>The most common response-based knowledge is soft targets, obtained by applying a softmax with temperature $T$ to the teacher’s logits:</p>
      <div class="math-block">$$p(z_i, T) = \\frac{\\exp(z_i / T)}{\\sum_j \\exp(z_j / T)}$$</div>
      <p>Where $z_i$ is the logit of class $i$, $T$ is the temperature, and $z_j$ is the logit of an arbitrary class $j$ in the set of all classes.</p>
      <p>A larger $T$ produces softer, more informative probabilities. These soft targets contain what Hinton called <strong>dark knowledge</strong>: hidden information about class similarities learned by the teacher. For example, a teacher may say a picture of a cat is 90% cat, 9% dog, and 0.001% car. That “9% dog” tells the student that cats look more like dogs than cars, something a hard label never would.</p>
      <div class="math-block">$$L_{\\text{ResD}}(p(z_t, T),\\, p(z_s, T)) = \\mathcal{L}_R(p(z_t, T),\\, p(z_s, T))$$</div>
      <p>In practice, the student is trained with two losses at once:</p>
      <ul>
        <li><strong>Distillation loss:</strong> between the student’s and the teacher’s softened outputs (at temperature $T$).</li>
        <li><strong>Student loss:</strong> between the student’s normal prediction ($T=1$) and the ground-truth hard labels $y$, using cross-entropy $\\mathcal{L}_{CE}(y, p(z_s, T=1))$.</li>
      </ul>

      <h4>2. Feature-Based Knowledge</h4>
      <p>Response-based knowledge relies on the teacher’s final logits. Feature-based knowledge goes deeper: it extracts intermediate activations (feature maps) from the teacher and uses them as supervision for the student, which provides more informative guidance.</p>
      <div class="math-block">$$L_{\\text{FeaD}}(f_t(x), f_s(x)) = \\mathcal{L}_F(\\Phi_t(f_t(x)),\\, \\Phi_s(f_s(x)))$$</div>
      <ul>
        <li><strong>Feature maps:</strong> $f_t(x)$ is the teacher’s feature map at the chosen intermediate layer, and $f_s(x)$ is the student’s.</li>
        <li><strong>Transformation functions $\\Phi_t, \\Phi_s$:</strong> teacher and student layers often differ in size or channels, so we apply transformations such as $N \\times N$ convolutions, linear projections, or spatial resizing to align the two feature spaces.</li>
        <li><strong>Feature similarity $\\mathcal{L}_F(\\cdot)$:</strong> measures how close the teacher and student features are ($\\mathcal{L}_1$ absolute differences, $\\mathcal{L}_2$ squared differences, $\\mathcal{L}_{CE}$ for probability-like maps, or $\\mathcal{L}_{MMD}$ Maximum Mean Discrepancy for distribution alignment).</li>
      </ul>

      <h4>3. Relation-Based Knowledge</h4>
      <p>A neural network learns much more than isolated features. It learns how features relate to each other and how samples relate inside the embedding space. Relation-based knowledge focuses on the geometry, structure, and pairwise relationships learned by the teacher.</p>
      <h5>Relations Between Feature Maps</h5>
      <p>Early work like the Flow of Solution Process (FSP) models the correlation between two teacher layers using the Gram matrix between feature maps, capturing structure beyond pixel activations:</p>
      <div class="math-block">$$L_{\\text{RelD}}(f_t, f_s) = \\mathcal{L}_{R^1}(\\Psi_t(\\hat{f}_t, \\check{f}_t),\\, \\Psi_s(\\hat{f}_s, \\check{f}_s))$$</div>
      <h5>Relations Between Data Samples</h5>
      <p>Another powerful direction models relations across samples so that if two inputs are similar in the teacher’s representation space, they stay similar in the student’s (via cosine similarity or Euclidean distance $\\psi$):</p>
      <div class="math-block">$$L_{\\text{RelD}}(F_t, F_s) = \\mathcal{L}_{R^2}(\\psi_t(t_i, t_j),\\, \\psi_s(s_i, s_j))$$</div>

      <h3 id="kd-schemes">Distillation Schemes: How We Train</h3>
      <p>Distillation schemes describe how the teacher and student are trained. Depending on whether the teacher is updated at the same time as the student, we get three main categories: <strong>offline distillation</strong>, <strong>online distillation</strong>, and <strong>self-distillation</strong>.</p>

      <h4>Offline Distillation</h4>
      <p>The classic and most widely used form of KD. The teacher is fully trained before any distillation happens: (1) a large, powerful teacher is trained on the dataset, then (2) its logits or intermediate features guide the training of a smaller student. It is simple to implement and reusable across frameworks, though training the large teacher is expensive and a large capacity gap can hinder the student.</p>

      <h4>Online Distillation</h4>
      <p>Introduced when a large pre-trained teacher does not exist or is too expensive to train. Teacher and student evolve simultaneously in an end-to-end framework—using deep mutual learning, ensembles of soft logits, multi-branch shared backbones, co-distillation, or adversarial discriminators. Its main challenge is keeping a stable higher-capacity teacher signal when both models train together.</p>

      <h4>Self-Distillation</h4>
      <p>A special case of online distillation where the teacher and student are the same network. The network teaches itself by transferring knowledge from deeper layers to shallower layers, attention maps, earlier snapshots, or early-exit heads—acting as a strong regularizer without requiring an external teacher.</p>

      <div class="article-mini-grid">
        <div class="article-mini-card">
          <h4>Offline</h4>
          <p>A knowledgeable expert teaching a student.</p>
        </div>
        <div class="article-mini-card">
          <h4>Online</h4>
          <p>Two learners studying together and sharing knowledge.</p>
        </div>
        <div class="article-mini-card">
          <h4>Self</h4>
          <p>A person reflecting on and learning from their own past work.</p>
        </div>
      </div>

      <h3 id="kd-arch">Teacher–Student Architectures</h3>
      <p>At the heart of knowledge distillation lies the teacher–student pair. One of the biggest challenges is the <strong>capacity gap</strong>: a deep, wide teacher has an expressive feature space that a lightweight student simply cannot replicate directly. Strategies to reduce this gap include:</p>
      <ul>
        <li>Building the student as a simplified version of the teacher</li>
        <li>Using a quantized version of the teacher to preserve its structure</li>
        <li>Designing compact architectures with depthwise separable convolutions</li>
        <li>Using Neural Architecture Search (NAS) to automatically discover good students</li>
        <li>Using <strong>teacher assistants</strong>: intermediate-size networks that act as a bridge</li>
      </ul>

      <h3 id="kd-algos">Distillation Algorithms</h3>
      <ul>
        <li><strong>Adversarial Distillation (GAN-based KD):</strong> Introduces a generator (for synthetic or hard examples) or a discriminator that tries to distinguish student outputs from teacher outputs, pushing the student closer to the teacher’s distribution.</li>
        <li><strong>Multi-Teacher Distillation (Ensemble KD):</strong> Combines averaged logits, diverse response/feature transfer, extra feature branches, or sequential <strong>Born-Again Networks</strong> where the student at step $t$ becomes the teacher at step $t+1$.</li>
        <li><strong>Graph-Based Distillation (Relational KD):</strong> Uses graphs as knowledge carriers (matching similarity matrices across vertices/edges) or GNN message passing to structure knowledge transfer across samples.</li>
      </ul>

      <h3 id="kd-self">A Deeper Look at Self-Distillation</h3>
      <p>In “Be Your Own Teacher” (Zhang et al., ICCV 2019), a single network acts as both teacher and student: deeper layers guide shallower layers via auxiliary classifiers attached to intermediate sections of the backbone (e.g., 3–5 parts in ResNet or VGG). Every auxiliary classifier is trained with three losses:</p>
      <ul>
        <li><strong>Cross-entropy loss:</strong> ensures each shallow classifier learns the correct ground-truth labels.</li>
        <li><strong>KL divergence loss:</strong> forces shallow classifiers to match the softened probability distribution of the deepest classifier.</li>
        <li><strong>Hint ($L_2$) feature loss:</strong> aligns feature maps of shallow and deep layers by minimizing their $L_2$ distance.</li>
      </ul>
      <div class="math-block">$$\\text{loss} = \\sum_{i=1}^{C} \\left[ (1 - \\alpha)\\,\\text{CrossEntropy}(q_i, y) + \\alpha\\,\\text{KL}(q_i, q_C) + \\lambda\\,\\|F_i - F_C\\|_2^2 \\right]$$</div>
      <p>For the deepest classifier, $\\alpha = 0$ and $\\lambda = 0$, so its supervision comes purely from ground-truth labels. The model trains end-to-end using $T > 1$ for soft-target distillation and $T = 1$ for standard cross-entropy. <strong>At inference time, all auxiliary classifiers are removed</strong>—so inference cost and model size remain identical to the baseline network while keeping higher accuracy and better generalization.</p>
      <p>Main variants include <strong>layer-wise distillation</strong>, <strong>online self-KD</strong>, <strong>snapshot distillation</strong> (using an older checkpoint as teacher), and <strong>early-exit distillation</strong>.</p>

      <h3 id="kd-conclusion">Conclusion &amp; References</h3>
      <p>Knowledge distillation lets us combine the accuracy of a large model with the footprint of a small one—transferring response, feature, or relation knowledge via offline, online, or self-distillation schemes. As models keep growing, deploying them to edge devices will depend increasingly on these techniques.</p>
      <ol>
        <li>G. Hinton, O. Vinyals, J. Dean. <em>Distilling the Knowledge in a Neural Network</em>. 2015.</li>
        <li>J. Gou, B. Yu, S. Maybank, D. Tao. <em>Knowledge Distillation: A Survey</em>. IJCV, 2021.</li>
        <li>L. Zhang et al. <em>Be Your Own Teacher: Improve the Performance of Convolutional Neural Networks via Self Distillation</em>. ICCV, 2019.</li>
        <li>T. Furlanello et al. <em>Born-Again Neural Networks</em>. ICML, 2018.</li>
        <li>Y. Zhang et al. <em>Deep Mutual Learning</em>. CVPR, 2018.</li>
        <li>J. Yim et al. <em>A Gift from Knowledge Distillation (FSP)</em>. CVPR, 2017.</li>
      </ol>
    `,
    quizzes: [
      {
        question: "Which type of knowledge uses the teacher’s intermediate activations (feature maps)?",
        options: ["Response-based", "Feature-based", "Relation-based", "None of these"],
        answer: 1
      },
      {
        question: "What does a larger temperature T do to the teacher’s softmax output?",
        options: ["Makes it sharper (more confident)", "Makes it softer (more spread out)", "Has no effect", "Turns it into one-hot labels"],
        answer: 1
      },
      {
        question: "What is “dark knowledge”?",
        options: [
          "Knowledge hidden in the training data labels",
          "Information about class similarities in the teacher’s soft targets",
          "Weights that were pruned from the model",
          "Knowledge from a secret second teacher"
        ],
        answer: 1
      },
      {
        question: "In “Be Your Own Teacher”, what happens to the auxiliary classifiers after training?",
        options: [
          "They are kept to ensemble predictions",
          "They are removed, so inference cost is unchanged",
          "They are fine-tuned on new data",
          "They replace the backbone"
        ],
        answer: 1
      }
    ]
  },

  "word-embeddings": {
    author: "Ahmed Gabr & Salma Yehia",
    authorUrl: "https://github.com/MIA-AI-Team",
    license: "CC BY 4.0",
    toc: [
      { id: "we-types", label: "Types & Foundations of Embeddings" },
      { id: "we-freq", label: "Frequency-Based: One-Hot, BoW, Co-occurrence, TF-IDF" },
      { id: "we-math", label: "Mathematics: Cosine Similarity" },
      { id: "we-w2v", label: "Word2Vec: CBOW, Skip-Gram & Negative Sampling" },
      { id: "we-glove", label: "GloVe (Global Vectors)" },
      { id: "we-bert", label: "BERT & Contextual Embeddings" },
      { id: "we-conclusion", label: "Conclusion & Future" }
    ],
    bodyHtml: `
      <p>Have you ever wondered how AI models like ChatGPT and Gemini see words and sentences? Well, just like everything with AI, it’s all numbers! Words and sentences are converted to “vectors” before being passed to AI models. Vectors, if you’re not familiar with them, are just a list of numbers. Current AI models represent each word in human language by a unique list of numbers—and where it gets really interesting is that the AI learns those numbers completely on its own from a large corpus of human text, such as Wikipedia.</p>

      <h3 id="we-types">Types of Embeddings &amp; How They Work</h3>
      <p>Embeddings convert an object—such as a word, sentence, image, or graph node—into a vector in a $d$-dimensional space:</p>
      <ul>
        <li><strong>Word Embeddings:</strong> Numerical representations of words capturing semantic relationships.</li>
        <li><strong>Document / Sentence Embeddings:</strong> Represent entire sentences or documents as single vectors for semantic search, clustering, and summarization.</li>
        <li><strong>Image Embeddings:</strong> Map images to dense vectors capturing color, texture, and shape.</li>
        <li><strong>Graph Embeddings:</strong> Map graph nodes to dense low-dimensional vectors capturing structural and semantic relationships.</li>
      </ul>
      <p>Mathematically, word embeddings map each word to a vector in a $d$-dimensional vector space (for example, $d = 300$). After tokenization and text preprocessing, training positions words that share meanings or contexts close together in that shared vector space.</p>

      <h3 id="we-freq">Frequency-Based Approaches</h3>
      <h4>1. One-Hot Encoding</h4>
      <p>Given a vocabulary of 50,000 words, one-hot encoding assigns each word an index from 1 to 50,000 and represents it as a vector of 49,999 zeros and a single 1 at that index.</p>
      <figure class="article-figure">
        <img src="images/OneHotFigure.jpg" alt="One-hot encoding example" loading="lazy" />
        <figcaption>One-hot encoding maps each vocabulary word to a sparse binary vector.</figcaption>
      </figure>
      <ul>
        <li><strong>Too large:</strong> Vector dimension equals the entire vocabulary size.</li>
        <li><strong>Sparse:</strong> Almost every dimension is 0 (only 1 active coordinate per word).</li>
        <li><strong>No similarity:</strong> Every word is equally distant from every other word.</li>
      </ul>

      <h4>2. Bag of Words (BoW)</h4>
      <p>Embeds an entire document by summing the one-hot vectors of all words in the document, recording word frequency while completely ignoring word order. Like one-hot encoding, vectors remain high-dimensional, sparse, and blind to syntax and semantics.</p>

      <h4>3. Co-occurrence Counts</h4>
      <p>Measures how frequently each word appears alongside other words in a window (for example, “digital” appearing with “computer” 1,670 times vs. “cherry” with “computer”). Rows of the co-occurrence matrix—optionally normalized into probabilities—serve as word vectors.</p>

      <h4>4. Term Frequency–Inverse Document Frequency (TF-IDF)</h4>
      <p>Weights each word by how frequently it appears in a specific document relative to how rare it is across the whole corpus—down-weighting common words like “the” while highlighting discriminative terms like “DNA”. However, TF-IDF still produces sparse vectors, ignores word order, and treats synonyms as unrelated dimensions.</p>

      <h3 id="we-math">Mathematics Behind Word Embeddings</h3>
      <p>To measure “closeness” in a high-dimensional embedding space, we use <strong>cosine similarity</strong>: the normalized dot product between two vectors, capturing the angle between them. Ideally, the angle between <em>Apple</em> and <em>Orange</em> is much smaller (higher cosine similarity) than between <em>Apple</em> and <em>Chair</em>.</p>
      <div class="math-block">$$\\text{cosine\\_similarity}(\\mathbf{a}, \\mathbf{b}) = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|}$$</div>
      <figure class="article-figure">
        <img src="images/CosineSimilarity.png" alt="Cosine Similarity between word vectors" loading="lazy" />
        <figcaption>Cosine similarity compares the angle between learned word vectors.</figcaption>
      </figure>

      <h3 id="we-w2v">Word2Vec: CBOW &amp; Skip-Gram</h3>
      <p>Word2Vec learns dense, continuous vectors by predicting words from their surrounding context using two architectures:</p>

      <h4>1. Continuous Bag of Words (CBOW)</h4>
      <p>Predicts a missing target word from its surrounding context words (e.g., predicting <em>tea</em> in “I am drinking ____”). One-hot context vectors pass through a shared hidden projection layer where they are averaged into a dense vector, and an output softmax predicts the target word.</p>
      <figure class="article-figure">
        <img src="images/CBOW.png" alt="CBOW architecture diagram" loading="lazy" />
        <figcaption>Continuous Bag of Words (CBOW) predicts the target word from context.</figcaption>
      </figure>

      <h4>2. Skip-Gram &amp; Negative Sampling</h4>
      <p>Skip-Gram reverses the task: given a target word (e.g., <em>drinking</em>), it predicts surrounding context words (<em>I, am, coffee, in</em>). It maintains two separate embedding matrices per word—a <strong>target embedding</strong> $u$ and a <strong>context embedding</strong> $v$—to capture asymmetrical word relationships (e.g., <em>doctor</em> vs. <em>hospital</em>).</p>
      <figure class="article-figure">
        <img src="images/SkipGram.png" alt="Skip-Gram architecture diagram" loading="lazy" />
        <figcaption>Skip-Gram predicts surrounding context words from a single target word.</figcaption>
      </figure>
      <ol>
        <li><strong>Build the dataset:</strong> Slide a context window (e.g., size 4) over every sentence to emit <code>(target, context)</code> pairs.</li>
        <li><strong>Sample &amp; embed:</strong> Fetch the target vector $u_t$ from the target matrix and context vector $v_c$ from the context matrix.</li>
        <li><strong>Compute softmax cross-entropy loss:</strong> Push $u_t$ closer to $v_c$ and away from all other words in vocabulary $V$:</li>
      </ol>
      <div class="math-block">$$\\mathcal{L}_{\\text{softmax}} = -\\log \\frac{\\exp(u_t^\\top v_c)}{\\sum_{w=1}^{|V|} \\exp(u_t^\\top v_w)}$$</div>
      <p>Because summing over the entire vocabulary $|V|$ on every update is prohibitively slow, Word2Vec uses <strong>Negative Sampling</strong>: instead of updating all $|V|$ words, it samples $K = 5\\text{–}20$ random negative words and trains a binary sigmoid objective:</p>
      <div class="math-block">$$\\mathcal{L}_{\\text{NEG}} = -\\log \\sigma(u_t^\\top v_c) - \\sum_{j=1}^{K} \\log \\sigma(-u_t^\\top v_j)$$</div>

      <h3 id="we-glove">GloVe (Global Vectors for Word Representation)</h3>
      <p>Developed at Stanford, <strong>GloVe</strong> combines local context with global corpus statistics by constructing a word co-occurrence matrix across the entire corpus and optimizing word vectors so their dot products match log co-occurrence ratios. This captures rich linear analogies such as:</p>
      <div class="math-block">$$\\vec{\\text{king}} - \\vec{\\text{man}} + \\vec{\\text{woman}} \\approx \\vec{\\text{queen}}$$</div>

      <h3 id="we-bert">BERT (Bidirectional Encoder Representations from Transformers)</h3>
      <p>Unlike Word2Vec and GloVe—which assign one static vector per word—<strong>BERT</strong> produces <strong>context-aware embeddings</strong>. The word “queen” receives two completely different vectors in:</p>
      <ul>
        <li><em>“Queen Victoria was queen of the United Kingdom…”</em></li>
        <li><em>“The queen is the most powerful piece in the game of chess.”</em></li>
      </ul>
      <p>By processing the entire sentence through a bidirectional Transformer, BERT generates contextual token vectors $V_1 \\dots V_N$ plus a special <code>&lt;CLS&gt;</code> token embedding $V_c$ representing the whole sentence.</p>
      <figure class="article-figure">
        <img src="images/BERT.png" alt="BERT contextual embeddings diagram" loading="lazy" />
        <figcaption>BERT generates contextual embeddings for each token plus a sentence-level &lt;CLS&gt; vector.</figcaption>
      </figure>

      <h3 id="we-conclusion">Conclusion &amp; Future of Word Embeddings</h3>
      <p>Word embeddings have revolutionized how machines interpret human language—evolving from sparse one-hot and bag-of-words vectors to dense Word2Vec and GloVe spaces, and finally to deeply contextual Transformer representations like BERT and GPT. Looking ahead, multimodal embeddings unifying text, images, audio, and video alongside few-shot and zero-shot learning continue to expand what AI systems can understand.</p>
    `,
    quizzes: [
      {
        question: "What does cosine similarity measure?",
        options: [
          "The Euclidean distance between two points",
          "The angle between two vectors",
          "The average of two vectors",
          "The length of the longest vector"
        ],
        answer: 1
      },
      {
        question: "In Skip-Gram with negative sampling, how many parameters are updated per (t, c) pair with K negative samples and dimension d?",
        options: ["K × d", "2 × K × d", "(K + 1) × d", "(K + 2) × d"],
        answer: 3
      },
      {
        question: "How many total parameters does Skip-Gram have (embedding dimension d, vocab size |V|)?",
        options: ["d × |V|", "2 × d × |V|", "2 × m × |V|", "2 × m × d × |V|"],
        answer: 1
      },
      {
        question: "How does GloVe differ from Word2Vec in its approach to word embeddings?",
        options: [
          "It uses only local context to learn word relationships",
          "It relies on overall co-occurrence patterns across the entire corpus",
          "It constructs word vectors randomly",
          "It does not require a text corpus"
        ],
        answer: 1
      }
    ]
  }
};
