export default {
  id: 'think-first-or-ask-first',
  type: 'blog',
  title: 'Think first, or ask first?',
  subtitle: 'Notes on two papers: Chain-of-Thought Prompting and Clarify When Necessary',
  status: 'published',
  url: null,
  feedUrl: null,
  desc: 'Notes on two papers: one gets a model to think before it answers, the other gets it to ask.',
  thumbnail: null,
  date: '2026-12-29T12:00:00',
  interactive: true,
  hideSectionNav: true,
  ogImage: 'og/think-first-or-ask-first.jpg',
  backdrop: 'desk',
  content: `
<p class="blog-article__byline">Blessy Hadassa Konedana</p>

<p>Ask a language model "Who won the US Open?" and it may just give you a name. But which event? Men's or women's? A person would probably ask. A model often guesses.</p>

<p>I recently read two papers that look at this from different sides. One is about getting a model to think before it answers. The other is about getting it to ask before it answers. I took notes by hand on both, and this post is what I took away.</p>

<h2>Thinking first</h2>

<p>Chain-of-Thought Prompting (Wei et al., 2022) starts from a simple problem: making a model bigger is not enough to make it reliable at multi-step reasoning. As I wrote in my notes, capacity isn't the same as a guarantee that every reasoning step will be correct.</p>

<p>The idea is to show the model a few examples where the reasoning is written out before the answer. On GSM8K, a set of grade school math problems, this took the PaLM 540B model from 18% solved to 57%.</p>

<p>The part I kept going back to was the comparison of prompts. If the model gives the answer first and the reasoning after, the benefit disappears. The reasoning comes too late to affect the answer. Filling the space with dots, so the model simply produces more tokens, does not help either. The written steps themselves matter, and so does their place.</p>

<p>But written reasoning can still be wrong. The authors looked at 50 wrong answers from one model, and just over half had major errors in the reasoning.</p>

<p><a href="https://drive.google.com/file/d/1BPdaGVgYDqioAFSHpI_ItAaHDAR1cQNZ/view?usp=sharing" target="_blank" rel="noopener noreferrer">The full paper with my highlights and handwritten notes (PDF)</a>. Paper by Wei et al., shared under CC BY 4.0. The highlights and notes are mine.</p>
<!--notes-viewer:1BPdaGVgYDqioAFSHpI_ItAaHDAR1cQNZ:Chain-of-Thought Prompting-->

<h2>Asking first</h2>

<p>Clarify When Necessary (Zhang and Choi, 2023) looks at a different kind of failure. Sometimes the model is not reasoning badly. The question itself is unclear.</p>

<p>The paper splits the problem into three parts: when to ask, what to ask, and how to use the reply. My first note in the margin was that ambiguity alone is not enough of a reason to ask. Many unclear questions have one obvious meaning, and asking every time would be tiring.</p>

<p>Their method for deciding when to ask is called Intent-Sim. The model writes a clarifying question, then imagines ten ways a user might reply. If the replies mostly agree, it can go ahead and answer. If they split into different meanings, it is worth asking.</p>

<p>What makes this different is what it measures. Many methods look at how much the model's final answers vary, which tells you the model is unsure but not why. Intent-Sim looks at how much the user's possible meanings vary.</p>

<p><a href="https://drive.google.com/file/d/17NxPeErnszpWG9OTY5apRGdmxwzzMWuj/view?usp=sharing" target="_blank" rel="noopener noreferrer">The full paper with my highlights and handwritten notes (PDF)</a>. Paper by Zhang and Choi, shared under CC BY 4.0. The highlights and notes are mine.</p>
<!--notes-viewer:17NxPeErnszpWG9OTY5apRGdmxwzzMWuj:Clarify When Necessary-->

<h2>Where the two meet</h2>

<p>The second paper also tests a prompt that grew out of chain-of-thought style reasoning. It asks the model, "Is a follow-up question needed here?" The results were mixed. So being able to reason step by step does not mean a model knows when to stop and ask.</p>

<p>I think of it this way. Thinking helps when the answer can be worked out from what you already have. Asking helps when something is missing. A good assistant has to tell the two apart.</p>

<h2>The question I am left with</h2>

<p class="post-callout">In Intent-Sim, the user's replies are the model's own predictions. In my notes I wrote next to this: <mark class="hand-note">when wrong, is it learning?</mark></p>

<p class="post-callout">If the model is confidently wrong about what people might mean, all ten imagined replies could agree, and it would never ask. The same thing can happen with a chain of thought that reads well and is still wrong. In both cases nothing looks unusual from the outside.</p>
<!--widget:intent-sim-->

<p class="post-callout">Two things I would like to try:</p>

<ul class="post-callout">
  <li>Change the number of imagined replies based on how unclear the question is, instead of always using ten.</li>
  <li>Compare the imagined replies with what real people say, and see how often the model is sure and wrong.
    <span class="data-sources__label">Real-people data is hard to collect, but some public datasets already have it:</span>
    <ul class="data-sources">
      <li><a href="https://github.com/aliannejadi/qulac" target="_blank" rel="noopener noreferrer">Qulac</a> (Aliannejadi et al., SIGIR 2019, <a href="https://arxiv.org/abs/1907.06554" target="_blank" rel="noopener noreferrer">paper</a>): over 10K crowdsourced question-answer pairs for clarifying questions, across 198 TREC topics. The closest match to Intent-Sim's imagined replies.</li>
      <li><a href="https://github.com/aliannejadi/ClariQ" target="_blank" rel="noopener noreferrer">ClariQ</a> (Aliannejadi et al., ConvAI3 at EMNLP 2020, <a href="https://arxiv.org/abs/2009.11352" target="_blank" rel="noopener noreferrer">paper</a>): a challenge set of ambiguous requests and clarifying questions for dialogue systems.</li>
      <li><a href="https://nlp.cs.washington.edu/ambigqa/" target="_blank" rel="noopener noreferrer">AmbigQA</a> (Min et al., EMNLP 2020, <a href="https://arxiv.org/abs/2004.10645" target="_blank" rel="noopener noreferrer">paper</a>): 14,042 questions from NQ-open, each with every plausible answer and a rewritten question for each one. Over half turned out to be ambiguous.</li>
      <li><a href="https://github.com/alisawuffles/ambient" target="_blank" rel="noopener noreferrer">AmbiEnt</a> (Liu et al., EMNLP 2023, <a href="https://arxiv.org/abs/2304.14399" target="_blank" rel="noopener noreferrer">paper</a>): 1,645 linguist-annotated examples of ambiguous sentences.</li>
    </ul>
  </li>
</ul>

<p class="post-callout post-callout--last">When should an AI system trust its own reasoning, and when should it stop and check with a person? That is the question I want to keep working on.</p>

<h2>What I am reading next</h2>

<ul class="reading-list">
  <li>I am now reading <b><a href="https://arxiv.org/abs/2604.02485" target="_blank" rel="noopener noreferrer">Failing to Falsify</a></b> (Jhaveri, GX-Chen, Sucholutsky and Choi, 2026). It looks at whether language models only test ideas they already believe. I want to see how that connects to a model being sure and wrong.</li>
  <li>After that, I plan to read <b><a href="https://arxiv.org/abs/2609.32255" target="_blank" rel="noopener noreferrer">Clarify the User or Verify the World?</a></b> (Li, Zhang, Xiao and Deng, 2026). Asking a person is not always the right check. Sometimes the answer is out in the world, and the agent should go and look. I want to understand how an agent can tell which one it needs.</li>
</ul>

<p>Together, these take me from how a model reasons, to when it should ask, to how it should check itself.</p>

<h2>Papers</h2>

<ul>
  <li>Jason Wei et al. Chain-of-Thought Prompting Elicits Reasoning in Large Language Models. NeurIPS 2022. <a href="https://arxiv.org/abs/2201.11903" target="_blank" rel="noopener noreferrer">arXiv:2201.11903</a></li>
  <li>Michael J.Q. Zhang and Eunsol Choi. Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs. Findings of NAACL 2025. My notes are on the 2023 arXiv version. <a href="https://arxiv.org/abs/2311.09469" target="_blank" rel="noopener noreferrer">arXiv:2311.09469</a></li>
</ul>
  `,
}
