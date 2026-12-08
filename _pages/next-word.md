---
layout: single
permalink: /teaching/modele-de-langage/
title: "Comment un modèle de langage écrit-il ?"
excerpt: "Une visualisation interactive de la prédiction du mot suivant dans un modèle de langage"
author_profile: true
---

Un modèle de langage comme ChatGPT ou Claude génère du texte un mot à la fois. Pour cela, il analyse le texte déjà écrit et convertit chaque mot en un vecteur, c’est-à-dire une liste de nombres qui représente sa signification dans un espace sémantique. Il combine ensuite ces vecteurs pour construire une représentation du contexte. À partir de celle-ci, il calcule la probabilité des différents mots pouvant suivre, en sélectionne un, l’ajoute au texte, puis répète ce processus jusqu’à obtenir une réponse complète.

Cliquez sur `Mot suivant` pour le voir faire.

<div class="nw" id="nw">
  <ol class="nw-steps" aria-hidden="true">
    <li data-step="read"><span class="nw-steps__n">1</span>Lire le texte</li>
    <li data-step="vec"><span class="nw-steps__n">2</span>Transformer les mots en vecteurs</li>
    <li data-step="score"><span class="nw-steps__n">3</span>Noter chaque mot suivant</li>
    <li data-step="draw"><span class="nw-steps__n">4</span>En tirer un au hasard</li>
    <li data-step="add"><span class="nw-steps__n">5</span>L'ajouter et recommencer</li>
  </ol>

  <p class="nw-text" id="nw-text" aria-live="polite"></p>

  <div class="nw-head">
    <span>L'espace sémantique</span>
    <span class="nw-head__hint">un croquis en 2 dimensions&#8239;: les vrais modèles en utilisent des milliers</span>
  </div>
  <figure class="nw-space">
    <svg id="nw-space" role="img" aria-label="Les mots dessinés comme des points dans un espace de sens à deux dimensions. Une flèche partant du centre, le vecteur de contexte, pointe vers les mots suivants les plus probables."></svg>
    <figcaption>
      <span><i class="nw-key nw-key--dot"></i>un mot</span>
      <span><i class="nw-key nw-key--read"></i>mots déjà lus</span>
      <span><i class="nw-key nw-key--arrow"></i>vecteur de contexte</span>
      <span><i class="nw-key nw-key--cand"></i>candidats (plus le cercle est grand, plus le mot est probable)</span>
    </figcaption>
  </figure>

  <div class="nw-head">
    <span>Mots suivants possibles</span>
    <span class="nw-head__hint">ou cliquez sur l'un d'eux pour le choisir vous-même</span>
  </div>
  <div class="nw-bars" id="nw-bars"></div>

  <div class="nw-controls">
    <div class="nw-buttons">
      <button type="button" class="nw-btn nw-btn--main" id="nw-next">Mot suivant</button>
      <button type="button" class="nw-btn" id="nw-play">Écrire jusqu'au bout</button>
      <button type="button" class="nw-btn nw-btn--quiet" id="nw-reset">Recommencer</button>
    </div>
    <div class="nw-temp" role="group" aria-label="Température">
      <span class="nw-temp__label">Température</span>
      <button type="button" data-t="0.4">Prudent <small>0,4</small></button>
      <button type="button" data-t="1" aria-pressed="true">Normal <small>1,0</small></button>
      <button type="button" data-t="1.8">Créatif <small>1,8</small></button>
    </div>
  </div>
</div>

<script src="{{ site.baseurl }}/assets/js/next-word.js"></script>

À observer
------

- **Les mots sont représentés par des points, et leur proximité traduit une certaine similarité.** Chaque mot est encodé sous forme de vecteur, que l'on peut imaginer comme une position dans un espace où les mots ayant des usages similaires se regroupent : les lieux avec les lieux, les actions avec les actions, etc. Le modèle combine les vecteurs des mots déjà lus pour construire un *vecteur de contexte*, représenté par la flèche verte. Les mots vers lesquels cette flèche pointe obtiennent les scores les plus élevés. Observez comment son orientation évolue des lieux vers les petits mots, puis vers les actions, au fil de la phrase.

- **Le texte déjà écrit détermine les mots susceptibles de suivre.** Après « a traversé la rue pour », des verbes comme *attraper*, *chercher*, *saluer* ou *retrouver* peuvent tous convenir, mais certains sont plus pertinents que d'autres. Si vous modifiez un mot au début de la phrase, les propositions suivantes changent également.

- **Le modèle effectue un tirage probabiliste : il ne choisit pas systématiquement le mot le plus probable.** En général, le mot ayant le score le plus élevé a davantage de chances d'être sélectionné, mais ce n'est pas toujours le cas. C'est pourquoi une même question peut donner lieu à des réponses différentes.

- **La température influence le degré de diversité du tirage.** Le mode Prudent renforce la préférence pour les mots les plus probables, ce qui rend le texte plus prévisible. À l'inverse, le mode Créatif répartit davantage les probabilités entre les différents mots : les propositions moins probables ont alors plus de chances d'être sélectionnées, rendant le texte plus original, mais potentiellement moins pertinent.

Un modèle de langage réel fonctionne selon un principe similaire, mais à une échelle bien plus importante. Il sélectionne les mots parmi un vocabulaire d'environ 100 000 fragments de mots, et non parmi seulement cinq propositions. Ses probabilités reposent sur des milliards de paramètres appris à partir de vastes ensembles de textes. Ses vecteurs comportent des milliers de dimensions, et non deux. Enfin, le score attribué à chaque mot dépend notamment de son degré d'alignement avec le vecteur de contexte.

Cette visualisation interactive est inspiré de [Next-word prediction](https://dentro.de/ai/visualizations/next-word-prediction/) sur dentro.de (en anglais), qui montre un vrai modèle faire ce travail pas à pas.
