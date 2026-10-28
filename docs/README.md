# Documentation Ludik

Index court. Objectif : donner à un agent (ou un humain) le strict nécessaire en moins
de 2 000 tokens, sans jamais rouvrir les documents d'origine.

| Fichier | Contenu | À lire quand |
|---|---|---|
| `../AGENTS.md` | Contexte, stack, règles de travail | Toujours (auto-chargé) |
| `produit/mvp.md` | MoSCoW, jalons, KPI, budget | Cadrer une fonctionnalité |
| `produit/parcours.md` | Parcours en 3 étapes, écrans, données | Concevoir un écran |
| `design/tokens.md` | Charte graphique exploitable | Toucher à l'UI |
| `research/synthese.md` | Problème, pivot, personas, concurrence | Rédiger du contenu |
| `decisions.md` | Décisions prises (ADR) | Avant de rouvrir un débat |
| `sources/README.md` | Où sont les originaux | Presque jamais |

## Règles d'économie de tokens

1. Un document d'origine n'est lu **qu'une fois**, puis distillé dans ce dossier.
2. On ne rattache jamais un `.docx`, `.pptx`, `.pdf` ou un HTML de charte en pièce jointe.
3. Un brief de tâche cite les fichiers à lire explicitement : « lis X et Y uniquement ».
4. Les recherches larges passent par un sous-agent ; il ne rend qu'une conclusion.
5. La boucle de feedback est `npm run build` + `npm run lint`, pas une conversation.
