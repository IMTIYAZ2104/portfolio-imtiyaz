// src/components/work-section.tsx
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, TrendingUp, Github } from "lucide-react";

/* ----------------- TYPES ----------------- */
type Metric = { label: string; value: string };
type CaseStudy = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  metrics?: Metric[];
  pdf: string;
  thumbnail?: string;
  github?: string;
};

/* ----------------- DATA ----------------- */
const CASE_STUDIES: CaseStudy[] = [
  {
    id: "rl",
    title: "Reinforcement Learning — Actor–Critic (Atlantis Defense)",
    description:
      "Custom 10×5 grid world; trained an Actor–Critic agent to balance movement and shooting to defend installations.",
    tags: ["Reinforcement Learning", "Actor–Critic", "Policy Gradient", "TensorFlow", "Python"],
    metrics: [
      { label: "Episodes", value: "1000+" },
      { label: "Avg survival", value: "30–50 steps" },
      { label: "Peak", value: ">70 steps" },
    ],
    pdf: "/case-studies/reinforcement-learning-project.pdf",
    github: "https://github.com/IMTIYAZ2104/Reinforcement-Learning",
  },
  {
    id: "nn-assignment-d",
    title: "Neural Networks — Assignment D",
    description:
      "Three-part NN exercise: CNN math (conv→ReLU→pool), MLP to learn a target function, and a Bayesian-flavored ANN check.",
    tags: ["Neural Networks", "Backpropagation", "Regularization", "Learning Rate", "Python", "TensorFlow/Keras"],
    metrics: [
      { label: "Parts", value: "D.1 / D.2 / D.3" },
      { label: "Key theme", value: "Learning dynamics & overfitting" },
    ],
    pdf: "/case-studies/nn-assignment-d.pdf",
    github: "https://github.com/IMTIYAZ2104/Neural-Networks",
  },
  {
    id: "face-lighting",
    title: "Face Recognition Under Different Lighting",
    description:
      "Preprocessing and augmentation to maintain recognition robustness across varied illumination conditions.",
    tags: ["Deep Learning", "Computer Vision", "CNN", "OpenCV", "TensorFlow", "Data Augmentation"],
    metrics: [{ label: "Robustness", value: "↑ via augmentation" }],
    pdf: "/case-studies/face-recognition-different-lighting.pdf",
    github: "https://github.com/IMTIYAZ2104/Machine-Learning",
  },
  {
    id: "svm-kernel",
    title: "Kernel-based SVM with Support Vectors",
    description:
      "Compared kernels, tuned C/γ, and visualized decision boundaries & support vectors for margin-based classification.",
    tags: ["Machine Learning", "SVM", "Kernels", "scikit-learn", "Model Selection"],
    metrics: [{ label: "Decision boundary", value: "Well-separated" }],
    pdf: "/case-studies/kernel-svm-support-vectors.pdf",
    github: "https://github.com/IMTIYAZ2104/Machine-Learning",
  },
  {
    id: "perceptron-2d",
    title: "Single-Layer 2D Perceptron for Digit Recognition",
    description:
      "Designed and trained a classic perceptron on linearly separable digit pairs; explored scaling & LR schedules.",
    tags: ["Machine Learning", "Perceptron", "Linear Models", "Python"],
    metrics: [{ label: "Convergence", value: "Achieved on separable sets" }],
    pdf: "/case-studies/single-layer-perceptron-digits.pdf",
    github: "https://github.com/IMTIYAZ2104/Machine-Learning",
  },
  {
    id: "health-risk",
    title: "Predictive Modelling for Early Detection of Health Risks",
    description:
      "Supervised learning with feature engineering and class imbalance handling to flag at-risk patients earlier.",
    tags: ["Data Mining", "Predictive Analytics", "XGBoost", "Imbalanced Data", "SHAP", "Business Analytics"],
    metrics: [
      { label: "Eval", value: "ROC-AUC / F1" },
      { label: "Explainability", value: "SHAP attributions" },
    ],
    pdf: "/case-studies/predictive-health-risk-modelling.pdf",
    github: "https://github.com/IMTIYAZ2104/Data-Mining-and-Predictive-Analytics",
  },
] as const;

/* -------- SUMMARY POPUPS (story-style) -------- */
const SUMMARY_POPUPS: Record<string, string[]> = {
  rl: [
    "THE CHALLENGE",
    "Defend the Atlantis grid while threats appear unpredictably. Optimize choices—move or shoot—inside a compact 10×5, step-based environment.",
    "THE SOLUTION: ACTOR–CRITIC METHOD",
    "Use Actor–Critic to balance action selection (Actor) with value feedback (Critic). The Critic stabilizes learning by judging actions, reducing variance and guiding better updates. This dual setup keeps decisions both informed and adaptable as the game evolves.",
    "NEURAL NETWORK ARCHITECTURE",
    "A shared backbone encodes the grid state efficiently. Two heads branch out:\n• Policy head → probability distribution over actions.\n• Value head → expected return for the current state.",
    "KEY RESULTS",
    "• Agent learns to prioritize when to shoot vs. when to move.\n• Stable training curves with improving survival over time.\n• Achieved 30–50 average survival steps; peaks above 70 in some runs.",
    "FUTURE DIRECTIONS",
    "• Scale to larger grids and richer rewards.\n• Introduce more dynamic, unpredictable enemies.\n• Explore PPO or DQN to improve learning efficiency and policy robustness.",
    "ADDITIONAL RESOURCES",
    "A Colab notebook and the full PDF explain the approach and results in detail.",
  ],
  "nn-assignment-d": [
    "THE CHALLENGE",
    "Three complementary NN tasks to understand end-to-end learning: (D.1) CNN math by hand, (D.2) an MLP that learns a target function, and (D.3) a small Bayesian-style ANN sanity check.",
    "D.1  CONV → ReLU → POOL",
    "Computed convolutions on activation maps with a 3×3 kernel, applied ReLU to zero-out negatives, then 2×2 max-pooling and flattening—building intuition for how CNNs compress and pass salient features forward.",
    "D.2  MLP LEARNS A TARGET FUNCTION",
    "Target: G(x) = (1 + sin x) / 4 (on nine x values). A small MLP (Dense layers, Keras) fits G(x) and compares learning rates (η∈{0.001, 0.005, 0.01, 0.05}). Insights: High η converges fast but can wobble; mid η (≈0.005–0.01) balances speed/stability; very low η is slow but steady. With tiny data, training accuracy can hit ~100% while validation lags → classic overfitting signal; use early stopping/regularization.",
    "D.3  BAYESIAN FLAVOR CHECK",
    "Built lightweight ANNs around probability pairs and validated with Bayes’ rule. Where predictions deviated, longer training/better synthetic data helped; overall, the setup illustrates how small ANNs can approximate posterior relationships but remain sensitive to data design.",
    "KEY RESULTS",
    "• CNN math pipeline verified end-to-end.\n• MLP reproduced G(x) with the expected LR trade-offs; overfitting observed on tiny sets.\n• ANN gave reasonable Bayesian approximations with room to improve data/epochs.",
    "NEXT",
    "Add regularization/early stopping, expand training points for G(x), and include derivatives for custom activations if explored; for the Bayes task, generate better-conditioned synthetic pairs and calibrate outputs.",
  ],
  "face-lighting": [
    "THE CHALLENGE",
    "Faces captured under very different illumination look like different people. We needed a representation that is robust to lighting while keeping identity cues.",
    "THE APPROACH: EIGENFACES (PCA)",
    "• Compute the average face, subtract it from all images to center the data.",
    "• Perform SVD/PCA to obtain eigenfaces (principal components) of the face space.",
    "• Project each image onto the top-k eigenfaces to get compact embeddings; reconstruct to study how much k preserves identity vs. lighting.",
    "Why it helps: PCA captures the dominant variance directions (often lighting), letting us analyze/truncate components to reduce illumination noise.",
    "WHAT WE IMPLEMENTED",
    "• Data prep: loaded \"allFaces\" matrix; built average face and centered matrix X.",
    "• Decomposition: SVD on X ⇒ eigenfaces (U) and singular values (S).",
    "• Orthogonality check: inner products between eigenfaces ≈ 0 (as expected).",
    "• Reconstruction study: r = 5, 10, 100, 200, 800… visualized quality vs. rank.",
    "• Dimensionality choice: inspected the singular-value curve (semi-log) to find an elbow; r≈100 gave strong reconstructions without overfitting.",
    "• Class cues: projected samples from two identities onto the 5th & 6th eigenfaces; their scatter separates, indicating identity signal in mid-rank PCs.",
    "KEY RESULTS",
    "• Average face + eigenfaces computed; components are orthogonal (inner products ~0).",
    "• Good visual reconstructions at r≈100; higher r yields diminishing returns.",
    "• 2D projections on selected PCs separate people reasonably well despite lighting shifts.",
    "FUTURE DIRECTIONS",
    "• Pre-normalize lighting (e.g., histogram equalization, Retinex).",
    "• Try LBP or Gabor features before PCA for illumination robustness.",
    "• Compare with a CNN baseline or use PCA as a compact preprocessor for SVM.",
    "RESOURCES",
    "• PDF: Face Recognition Under Different Lighting (see “View PDF”).",
  ],
  "svm-kernel": [
    "THE CHALLENGE",
    "Classify two datasets: one that’s linearly separable and one that is not—while visualizing margins, decision boundaries, and identifying support vectors.",
    "THE SOLUTION: LINEAR + KERNEL SVM",
    "• Linear SVM for the separable set to learn a maximum-margin hyperplane.",
    "• RBF-kernel SVM for the non-linear set to curve the decision boundary in feature space.",
    "Why it works: Linear SVM maximizes margin; RBF kernel implicitly maps inputs to a higher-dimensional space where classes become separable.",
    "WHAT WE IMPLEMENTED",
    "• Loaded two datasets (linear and non-linear) and trained SVMs via scikit-learn (SVC).",
    "• Linear case: extracted weights/intercept → computed slope/intercept; plotted decision line and ±margin lines; highlighted support vectors.",
    "• Non-linear case: trained SVC(kernel='rbf', C=1e10), evaluated decision_function over a meshgrid; plotted 0-level contour as boundary; highlighted support vectors.",
    "KEY RESULTS",
    "• Linear set: clear separating hyperplane with visible margins; support vectors correctly identified.",
    "• Non-linear set: smooth curved boundary that fits the class structure; a small set of support vectors defines the solution.",
    "• Visualization confirms margin geometry and kernel effect on boundary shape.",
    "FUTURE DIRECTIONS",
    "• Tune C and γ (gamma) via grid search to balance margin width vs. overfitting.",
    "• Try polynomial kernels; compare with logistic regression and margin-based metrics.",
    "• Calibrate probabilities (Platt scaling) for downstream decision thresholds.",
    "RESOURCES",
    "• PDF: Kernel-based SVM Classifier with Support Vectors (see “View PDF”).",
  ],
  "perceptron-2d": [
    "THE CHALLENGE",
    "Recognize handwritten digits (28×28 images) using only a simple, single-layer perceptron without hidden layers. The task: detect one digit (e.g., 0, 1, 2, or 8) while rejecting all others.",
    "THE SOLUTION: 2D PERCEPTRON",
    "• Inputs: 784 neurons (pixels).\n• Output: 1 neuron returning +1 if the digit matches target, −1 otherwise.\n• Training: applied perceptron learning rule with bias integration and dynamic learning rate decay.",
    "WHAT WE IMPLEMENTED",
    "• Loaded digits.mat (5000 train, 1000 test samples).\n• Trained perceptron separately for digits 0, 1, 2, 8.\n• Monitored errors per epoch and adjusted learning rate.\n• Visualized learned weight matrix as a 28×28 heatmap, revealing stroke-like templates.",
    "KEY RESULTS",
    "• Digit 0: error ≈ 1.7%.\n• Digit 1: error ≈ 1.6% (best).\n• Digit 2: error ≈ 4.5%.\n• Digit 8: error ≈ 7.5% (hardest, overlaps visually with others).\n\nPerformance shows perceptron can handle linearly separable digits but struggles with complex ones.",
    "FUTURE DIRECTIONS",
    "• Explore multi-layer perceptrons with backpropagation.\n• Use better feature extraction (edges, strokes).\n• Augment dataset and tune learning rates.\n• Compare with logistic regression or SVM baselines.",
  ],
  "health-risk": [
    "THE CHALLENGE",
    "Healthcare needs early detection of risks (like heart disease/stroke) from lifestyle and clinical data. The task was to predict at-risk patients reliably from a Kaggle dataset.",
    "DATA PREPARATION",
    "• Missing values replaced with mean/mode depending on type.\n• Normalization applied.\n• PCA analysis identified top-5 drivers: Low Pressure, Age, Gender, KCM, Impulse (~53% cumulative variance).",
    "ALGORITHMS TESTED",
    "• Logistic Regression: ~82.5% accuracy at 7-fold CV (but ~236 misclassifications).\n• Decision Tree: tuned splitting criteria; Gain Ratio proved best. At 6-fold CV, accuracy ~98.9%, only 15 misclassifications.",
    "KEY RESULTS",
    "• Decision Tree outperformed Logistic Regression and other models.\n• High accuracy and balanced error profile.\n• Illustrates how model choice strongly depends on dataset characteristics.",
    "FUTURE DIRECTIONS",
    "• Explore ensembles (Random Forest, XGBoost) for robustness.\n• Try handling class imbalance with SMOTE/weighting.\n• Extend to larger or multi-condition datasets for generalizability.",
    "RESOURCES",
    "• Dataset: Kaggle Heart Disease Classification\n• PDF: Predictive Modelling for Early Detection of Health Risks (see “View PDF”).",
  ],
};

/* ----------------- FILTERS (course folders) ----------------- */
const FILTERS = [
  "All",
  "Adv Data Mining & ML",
  "Artificial Intelligence",
  "Business Analytics",
  "Cloud Computing",
  "Data Mining & Predictive Analytics",
  "Data Science",
  "Deep Learning",
  "Machine Learning",
  "Neural Networks",
  "Reinforcement Learning",
] as const;
type Filter = typeof FILTERS[number];

function matchesFilter(item: CaseStudy, filter: Filter) {
  if (filter === "All") return true;
  const T = item.tags.join(" ").toLowerCase();
  const has = (re: RegExp) => re.test(T);
  switch (filter) {
    case "Adv Data Mining & ML":
      return has(/data\s*mining|feature\s*engineering|xgboost|imbalanc|shap|advanced|grid\s*search|pipeline/);
    case "Artificial Intelligence":
      return has(/artificial\s*intelligence|ai(?!\w)|reasoning|agents?/);
    case "Business Analytics":
      return has(/business\s*analytics|bi\s|dashboard|kpi|stakeholder|report/i);
    case "Cloud Computing":
      return has(/cloud|aws|azure|gcp|s3|lambda|compute|container|docker|kubernetes/);
    case "Data Mining & Predictive Analytics":
      return has(/data\s*mining|predictive|classification|regression|xgboost|random\s*forest|shap|imbalanc/);
    case "Data Science":
      return has(/data\s*science|eda|feature\s*engineering|notebook|python|pandas|numpy|sklearn|workflow/);
    case "Deep Learning":
      return has(/deep\s*learning|cnn|rnn|lstm|transformer|pytorch|tensorflow|vision/);
    case "Machine Learning":
      return has(/machine\s*learning|svm|perceptron|linear|logistic|knn|naive\s*bayes|scikit/);
    case "Neural Networks":
      return has(/neural\s*net|backprop|activation|regularization|dropout|nn\b/);
    case "Reinforcement Learning":
      return has(/reinforcement|actor.?critic|policy|q-?learning|rl\b/);
    default:
      return true;
  }
}

/* ----------------- COMPONENT ----------------- */
export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [pdfSrc, setPdfSrc] = useState<string | null>(null);
  const [summaryId, setSummaryId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (CASE_STUDIES as CaseStudy[]).filter((cs) => matchesFilter(cs, activeFilter)),
    [activeFilter]
  );

  const openPdf = (url: string) => setPdfSrc(url);
  const closePdf = () => setPdfSrc(null);

  const openSummary = (id: string) => setSummaryId(id);
  const closeSummary = () => setSummaryId(null);

  // lock body scroll for modals + ESC to close
  useEffect(() => {
    const hasModal = pdfSrc || summaryId;
    if (!hasModal) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (pdfSrc) closePdf();
        if (summaryId) closeSummary();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [pdfSrc, summaryId]);

  return (
    <section id="work" className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-8 lg:mb-10 animate-fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Case Studies (Coursework & Applied ML)
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto px-4">
            Hands-on case studies from coursework and practical experiments
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1 rounded-full text-sm border transition
                ${activeFilter === f ? "bg-brand text-brand-foreground border-brand" : "bg-card border-card-border hover:bg-muted"}`}
              aria-pressed={activeFilter === f}
              aria-label={`Filter case studies by ${f}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((item, idx) => (
            <Card
              key={item.id}
              className="group hover:shadow-lg transition-all duration-normal hover:-translate-y-1 animate-fade-up h-full flex flex-col"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <CardHeader className="flex-shrink-0">
                <button
                  onClick={() => openPdf(item.pdf)}
                  className="text-left group/hl w-full"
                  aria-label={`Open PDF case study: ${item.title}`}
                >
                  <CardTitle className="text-lg sm:text-xl font-semibold group-hover/hl:text-brand transition-colors">
                    {item.title}
                  </CardTitle>
                  <div className="mt-2 mb-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wide bg-brand/10 text-brand px-2 py-0.5 rounded">
                      PDF
                    </span>
                  </div>
                  <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
                    {item.description}
                  </p>
                </button>
              </CardHeader>

              <CardContent className="space-y-4 flex-grow">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>

                {item.metrics && item.metrics.length > 0 && (
                  <div className="space-y-2">
                    {item.metrics.map((m, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-text-secondary">{m.label}</span>
                        <span className="font-medium text-brand flex items-center">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>

              {/* Footer actions: responsive, uncluttered */}
              <CardFooter className="pt-4 flex-shrink-0">
                <div className="flex w-full flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex w-full gap-2">
                    <Button
                      size="sm"
                      className="group w-full sm:flex-1 whitespace-nowrap px-4"
                      onClick={() => openPdf(item.pdf)}
                      aria-label={`Open PDF case study: ${item.title}`}
                    >
                      <FileText className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-fast" />
                      View PDF
                    </Button>

                    {SUMMARY_POPUPS[item.id] && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="group w-full sm:flex-1 whitespace-nowrap px-4"
                        onClick={() => openSummary(item.id)}
                        aria-label={`Open quick summary: ${item.title}`}
                      >
                        Quick Summary
                      </Button>
                    )}
                  </div>

                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on GitHub"
                      className="inline-flex items-center justify-center h-9 w-9 rounded-full
                                 border border-card-border bg-card text-text-secondary
                                 transition-all duration-200 hover:text-brand hover:border-brand hover:bg-brand/5 hover:scale-110
                                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                      aria-label={`Open GitHub repository for ${item.title}`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* PDF Modal */}
      {pdfSrc &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
            onClick={closePdf}
            aria-modal="true"
            role="dialog"
          >
            <div
              className="w-full max-w-5xl bg-background rounded-lg border border-border shadow-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-3 border-b">
                <h4 className="font-semibold text-text-primary text-sm sm:text-base truncate">Case Study</h4>
                <div className="flex items-center gap-2">
                  <a href={pdfSrc} target="_blank" rel="noopener noreferrer" className="text-sm underline">
                    Open in new tab
                  </a>
                  <button onClick={closePdf} className="px-2 py-1 text-sm border rounded hover:bg-muted">
                    Close
                  </button>
                </div>
              </div>
              <div className="h-[80vh]">
                <iframe src={pdfSrc} className="w-full h-full" title="Case Study PDF" />
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* -------- SUMMARY MODAL -------- */}
      {summaryId &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
            onClick={closeSummary}
            aria-modal="true"
            role="dialog"
          >
            <div
              className="w-full max-w-3xl bg-background rounded-lg border border-border shadow-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Close button */}
              <div className="flex items-center justify-between p-3 border-b">
                <h4 className="font-semibold text-text-primary text-sm sm:text-base truncate">
                  Quick Summary
                </h4>
                <button
                  onClick={closeSummary}
                  className="px-2 py-1 text-sm border rounded hover:bg-muted"
                >
                  Close
                </button>
              </div>

              {/* Body */}
              <div className="p-4 max-h-[75vh] overflow-y-auto space-y-3 text-sm sm:text-base">
                {SUMMARY_POPUPS[summaryId].map((line, i) =>
                  line.toUpperCase() === line && line.length < 40 ? (
                    <h5 key={i} className="font-semibold text-brand mt-4">
                      {line}
                    </h5>
                  ) : (
                    <p key={i} className="text-text-secondary leading-relaxed">
                      {line}
                    </p>
                  )
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}