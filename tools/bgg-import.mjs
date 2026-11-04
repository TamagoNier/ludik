#!/usr/bin/env node
/**
 * Import BoardGameGeek — preuve F01 (base de jeux réelle).
 *
 * Usage :
 *   BGG_TOKEN=xxxx-xxxx node tools/bgg-import.mjs
 *
 * Prérequis : une application BGG approuvée et un token créé sur
 * https://boardgamegeek.com/applications (policy du 02/07/2025 : la XML API
 * exige un Authorization: Bearer). Ludik est enregistrée comme application
 * commerciale (gratuite tant que < 100 comptes payants).
 *
 * Sortie : data/bgg-catalog.json + rapport d'écarts avec les fiches d'amorçage.
 * Sans dépendance : le XMLAPI2 est prévisible, on parse les attributs à la main.
 */

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const BGG_THING_URL = 'https://boardgamegeek.com/xmlapi2/thing';
const BATCH_SIZE = 40;
const BATCH_PAUSE_MS = 5000;
const QUEUE_RETRY_MS = 5000;
const QUEUE_MAX_RETRIES = 12;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Récupère les bggId vérifiés dans src/data (fiches d'amorçage). */
async function collectSeedGames() {
  const games = [];
  const files = (await readdir('src/data/catalog'))
    .filter((name) => name.endsWith('.ts'))
    .map((name) => path.join('src/data/catalog', name));
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const re = /\{\s*id:\s*'([^']+)'.*?bggId:\s*(\d+)/gs;
    let match;
    while ((match = re.exec(source)) !== null) {
      games.push({ gameId: match[1], bggId: Number(match[2]) });
    }
  }
  return games;
}

async function fetchBatch(ids, token) {
  const url = `${BGG_THING_URL}?id=${ids.join(',')}&stats=1`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 503 || response.status === 202) {
    // BGG met la requête en file : il faut redemander après quelques secondes.
    throw Object.assign(new Error(`queued (${response.status})`), { queued: true });
  }
  if (response.status === 401) {
    throw new Error('401 — le BGG_TOKEN est absent ou refusé (voir boardgamegeek.com/applications)');
  }
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} sur ${url}`);
  }
  return response.text();
}

function attr(block, tag) {
  const match = block.match(new RegExp(`<${tag}\\s+value="([^"]*)"`, 'i'));
  return match ? Number(match[1]) : undefined;
}

/** Extraction minimale du XMLAPI2 : champs chiffrés + noms + poids. */
function parseThing(xml, bggId) {
  const block = xml.match(new RegExp(`<item[^>]*id="${bggId}"[\\s\\S]*?</item>`, 'i'));
  if (!block || block[0].includes(' messagename="')) return undefined;
  const body = block[0];

  const primaryName = body.match(
    /<name[^>]*type="primary"[^>]*value="([^"]*)"/i,
  )?.[1];
  // BGG note sur 10 en décimal à point ; nos fiches aussi (formatRating fr).
  const ratingsBody = body.match(/<statistics[\s\S]*<ratings[\s\S]*?<\/ratings>/i)?.[0] ?? '';
  const average = number(ratingsBody, 'average');
  const bayes = number(ratingsBody, 'bayesaverage');
  const weight = number(ratingsBody, 'averageweight');
  const usersrated = number(ratingsBody, 'usersrated');

  return {
    bggId,
    bggName: primaryName,
    minPlayers: attr(body, 'minplayers'),
    maxPlayers: attr(body, 'maxplayers'),
    minPlaytime: attr(body, 'minplaytime'),
    maxPlaytime: attr(body, 'maxplaytime'),
    playingTime: attr(body, 'playingtime'),
    minAge: attr(body, 'minage'),
    rating: bayes ?? average,
    usersRated: usersrated,
    /** Complexité BGG sur 5, sans échelle chez nous : stocké brut. */
    complexity: weight,
  };
}

function number(context, prop) {
  const match = context.match(new RegExp(`<${prop}\\s+value="([^"]*)"`, 'i'));
  return match ? Number(match[1]) : undefined;
}

function diffSeeds(seeds, imported) {
  return seeds
    .filter((seed) => {
      const item = imported.get(seed.bggId);
      if (!item) return true;
      const missing =
        item.minPlayers === undefined ||
        item.maxPlayers === undefined ||
        item.playingTime === undefined;
      return missing;
    })
    .map((seed) => {
      const item = imported.get(seed.bggId);
      if (!item) return `${seed.gameId} (bggId ${seed.bggId}) : introuvable dans la réponse BGG`;
      return `${seed.gameId} (bggId ${seed.bggId}) : données chiffrées incomplètes — ${JSON.stringify(item)}`;
    });
}

async function main() {
  const token = process.env.BGG_TOKEN;
  if (!token) {
    console.error('BGG_TOKEN manquant : exporte le token créé sur boardgamegeek.com/applications.');
    process.exit(2);
  }

  const seeds = await collectSeedGames();
  console.log(`${seeds.length} fiches d'amorçage avec bggId importé.`);

  const imported = new Map();
  for (let offset = 0; offset < seeds.length; offset += BATCH_SIZE) {
    const batchIds = seeds.slice(offset, offset + BATCH_SIZE).map((seed) => seed.bggId);
    const distinctIds = [...new Set(batchIds)];

    let xml;
    for (let attempt = 1; attempt <= QUEUE_MAX_RETRIES; attempt += 1) {
      try {
        xml = await fetchBatch(distinctIds, token);
        break;
      } catch (error) {
        if (error.queued && attempt < QUEUE_MAX_RETRIES) {
          await sleep(QUEUE_RETRY_MS);
          continue;
        }
        throw error;
      }
    }
    if (!xml) throw new Error('BGG reste en file : réessaie plus tard.');

    for (const id of distinctIds) {
      const item = parseThing(xml, id);
      if (item) imported.set(id, item);
    }
    console.log(`Lot ${Math.floor(offset / BATCH_SIZE) + 1} — ${imported.size} fiches cumulées.`);
    if (offset + BATCH_SIZE < seeds.length) await sleep(BATCH_PAUSE_MS);
  }

  const diffs = diffSeeds(seeds, imported);
  await mkdir('data', { recursive: true });
  await writeFile(
    'data/bgg-catalog.json',
    `${JSON.stringify([...imported.values()], null, 2)}\n`,
  );

  if (diffs.length > 0) {
    console.error('Écarts détectés :');
    for (const line of diffs) console.error(`  - ${line}`);
  }
  console.log(`Écrit : data/bgg-catalog.json (${imported.size} fiches). Écarts : ${diffs.length}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
