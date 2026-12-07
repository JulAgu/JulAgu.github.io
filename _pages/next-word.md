---
layout: single
permalink: /teaching/modele-de-langage/
title: "Comment un modèle de langage écrit-il ?"
excerpt: "Une visualisation interactive de la prédiction du mot suivant dans un modèle de langage"
author_profile: true
---

Un modèle de langage comme ChatGPT ou Claude écrit **un mot à la fois**. Il lit le texte déjà écrit et transforme chaque mot en vecteur, c'est-à-dire en une liste de nombres qui le place dans un espace sémantique (qui represente les signification des mots). Il combine ces vecteurs en un seul vecteur de *contexte*, donne une probabilité à chaque mot suivant possible, en tire un au hasard, l'ajoute au texte et recommence. Cliquez sur `Mot suivant` pour le voir faire.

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

- **Les mots sont des points, et proche veut dire apparenté.** Chaque mot est stocké sous forme de vecteur, que l'on peut se représenter comme une position dans un espace où les mots d'usage semblable se regroupent : les lieux avec les lieux, les actions avec les actions. Le modèle mélange les vecteurs du texte déjà lu en un seul *vecteur de contexte*, la flèche verte. Les mots situés là où elle pointe obtiennent les meilleures notes. Regardez la flèche passer des lieux aux petits mots puis aux actions à mesure que la phrase avance.
- **Le texte déjà écrit fixe les chances.** Après *«a traversé la rue pour»*, les verbes *attraper*, *chercher*, *saluer* et *retrouver* ont tous du sens, mais certains conviennent mieux que d'autres. Changez un mot plus tôt dans la phrase et toute la liste des candidats change.
- **Le modèle tire au sort ; il ne prend pas simplement le premier mot.** La plupart du temps, la barre la plus longue gagne, mais pas toujours. C'est pourquoi une même question peut recevoir des réponses différentes.
- **La température règle l'audace du tirage.** Les barres en pointillés montrent les probabilités d'origine du modèle. *Prudent* accentue l'avance du favori : le texte devient prévisible. *Créatif* aplatit les barres : les mots peu probables gagnent plus souvent et le texte devient plus surprenant (et plus souvent faux).

Un vrai modèle fonctionne de la même façon, à une bien plus grande échelle. Il choisit parmi environ 100 000 morceaux de mots, et non parmi cinq, et ses probabilités viennent de milliards de nombres appris sur des textes. Ses vecteurs ont des milliers de dimensions, pas deux, et la note d'un mot dépend de l'alignement entre son vecteur et le vecteur de contexte.

Inspiré de [Next-word prediction](https://dentro.de/ai/visualizations/next-word-prediction/) sur dentro.de (en anglais), qui montre un vrai modèle faire ce travail pas à pas.
