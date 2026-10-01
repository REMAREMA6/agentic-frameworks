# Learning to Give Checkable Answers with Prover-Verifier Games — legibility for verification

- **Title:** Learning to Give Checkable Answers with Prover-Verifier Games
- **Author/Site:** Cem Anil, Guodong Zhang, Yuhuai Wu, Roger Grosse (University of Toronto / Vector Institute). arXiv:2108.12099 [cs.LG], submitted 27 Aug 2021.
- **Source URLs:** https://arxiv.org/abs/2108.12099
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (peer-reviewed / widely cited; ICLR-equivalent standing per citation practice).

---

## 1. What it says (verbatim excerpts — Prover-Verifier Games, arXiv 2108.12099)

Abstract:

> "Our ability to know when to trust the decisions made by machine learning systems has not kept up with the staggering improvements in their performance, limiting their applicability in high-stakes domains. We introduce Prover-Verifier Games (PVGs), a game-theoretic framework to encourage learning agents to solve decision problems in a verifiable manner. The PVG consists of two learners with competing objectives: a trusted verifier network tries to choose the correct answer, and a more powerful but untrusted prover network attempts to persuade the verifier of a particular answer, regardless of its correctness. The goal is for a reliable justification protocol to emerge from this game. We analyze variants of the framework, including simultaneous and sequential games, and narrow the space down to a subset of games which provably have the desired equilibria. We develop instantiations of the PVG for two algorithmic tasks, and show that in practice, the verifier learns a robust decision rule that is able to receive useful and reliable information from an untrusted prover. Importantly, the protocol still works even when the verifier is frozen and the prover's messages are directly optimized to convince the verifier."

## 2. Facts

- Prover-Verifier Game (PVG): two learners with competing objectives — a **trusted verifier network tries to choose the correct answer**, and a more powerful but **untrusted prover network** tries to persuade the verifier of a particular answer regardless of correctness.
- Goal: a reliable justification protocol emerges from the game.
- Game variants analyzed (simultaneous and sequential); subset provably has desired equilibria.
- In practice the verifier learns a robust decision rule that receives useful, reliable information from an untrusted prover.
- The protocol still works even when the **verifier is frozen** and the prover's messages are directly optimized to convince it.

## 3. What it teaches

- The verifier is **trusted and separate**; the prover is powerful but explicitly untrusted — exactly the asymmetry Gap 28 needs: the agent's own statement is untrusted, the check is trusted.
- "Checkable answers" can be trained for: outputs are shaped so a weaker checker can verify them (legibility for verification), not so they merely look plausible.
- Robustness result: verification survives even an adversarial prover optimizing directly to fool the verifier — the check is not defeated by the checked party optimizing its presentation.
- For Gap 28: a consultation *record written for verifiability* (by a separate checker) is the design target, not a self-report that looks good.

**Cross-check note:** direct pairing with the 2024 prover-verifier games update (M-93); verifier-as-trusted-checker structure from M-87; the "untrusted prover" framing matches Thread C's evidence on faked compliance (M-111, M-112).

---

**M-92** — Gap 28, Thread A research — verification research thread.