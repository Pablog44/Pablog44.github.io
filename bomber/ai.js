import { CELL, GRID_W, GRID_H, CELL_SIZE, gridToWorld } from './arenas.js';

// Smart Bomberman AI with Chain-Reaction Danger Maps, Timed BFS Escape Solver,
// Anti-Suicide Bomb Simulation, Power-up Hunting, Enemy Trapping & Bomb Kicking.

const DIRS = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
];

const DIFFICULTY_CFG = {
    easy: {
        thinkInterval: 0.30,
        searchDepth: 10,
        aggression: 0.45,
        trapAnalysis: false,
        useKick: false,
        safetyMargin: 0.42,
        mistakeChance: 0.14,
    },
    normal: {
        thinkInterval: 0.15,
        searchDepth: 15,
        aggression: 0.75,
        trapAnalysis: false,
        useKick: true,
        safetyMargin: 0.32,
        mistakeChance: 0.04,
    },
    hard: {
        thinkInterval: 0.08,
        searchDepth: 20,
        aggression: 1.0,
        trapAnalysis: true,
        useKick: true,
        safetyMargin: 0.26,
        mistakeChance: 0.0,
    },
    expert: {
        thinkInterval: 0.045,
        searchDepth: 26,
        aggression: 1.25,
        trapAnalysis: true,
        useKick: true,
        safetyMargin: 0.22,
        mistakeChance: 0.0,
    },
};

function inBounds(r, c) {
    return r >= 0 && r < GRID_H && c >= 0 && c < GRID_W;
}

function getBombBlastCells(grid, br, bc, range) {
    const cells = [{ r: br, c: bc }];
    for (const { dr, dc } of DIRS) {
        for (let step = 1; step <= range; step++) {
            const nr = br + dr * step;
            const nc = bc + dc * step;
            if (!inBounds(nr, nc)) break;
            const cell = grid[nr][nc];
            if (cell === CELL.HARD || cell === CELL.SUDDEN) break;
            cells.push({ r: nr, c: nc });
            if (cell === CELL.SOFT) break;
        }
    }
    return cells;
}

export function buildDangerMap(state, extraBomb = null) {
    const danger = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(Infinity));

    // 1. Active lethal flames
    for (const [key] of state.activeFlames) {
        const [r, c] = key.split('_').map(Number);
        if (inBounds(r, c)) danger[r][c] = 0;
    }

    // 2. Upcoming Sudden Death drops
    if (state.suddenUpcoming) {
        for (const drop of state.suddenUpcoming) {
            if (inBounds(drop.r, drop.c)) {
                danger[drop.r][drop.c] = Math.min(danger[drop.r][drop.c], Math.max(0.05, drop.eta));
            }
        }
    }

    // 3. Collect all bombs (plus optional simulated bomb)
    const allBombs = state.bombs.map(b => ({
        r: b.r,
        c: b.c,
        timer: Math.max(0.02, b.timer),
        range: b.range,
        sliding: b.sliding,
        slideDr: b.slideDr,
        slideDc: b.slideDc,
    }));
    if (extraBomb) {
        allBombs.push({
            r: extraBomb.r,
            c: extraBomb.c,
            timer: extraBomb.timer,
            range: extraBomb.range,
            sliding: false,
            slideDr: 0,
            slideDc: 0,
        });
    }

    if (allBombs.length === 0) return danger;

    // Precompute blast footprints + project sliding bombs to their stopping tile
    const footprints = allBombs.map(b => {
        const fp = getBombBlastCells(state.grid, b.r, b.c, b.range);
        if (b.sliding && (b.slideDr !== 0 || b.slideDc !== 0)) {
            let sr = b.r;
            let sc = b.c;
            for (let k = 0; k < 12; k++) {
                const nr = sr + b.slideDr;
                const nc = sc + b.slideDc;
                if (!inBounds(nr, nc) || state.grid[nr][nc] !== CELL.EMPTY) break;
                sr = nr;
                sc = nc;
                fp.push({ r: sr, c: sc });
            }
            // Also include blast from its predicted resting place
            for (const cell of getBombBlastCells(state.grid, sr, sc, b.range)) {
                fp.push(cell);
            }
        }
        return fp;
    });

    // Map bomb positions for fast chain-reaction lookup
    const effTimers = allBombs.map(b => b.timer);
    const bombIndexByCell = new Map();
    allBombs.forEach((b, idx) => bombIndexByCell.set(`${b.r}_${b.c}`, idx));

    // Propagate chain reactions until convergence
    let changed = true;
    let iter = 0;
    while (changed && iter < allBombs.length + 2) {
        changed = false;
        iter++;
        for (let i = 0; i < allBombs.length; i++) {
            const chainT = effTimers[i] + 0.06;
            for (const cell of footprints[i]) {
                const targetIdx = bombIndexByCell.get(`${cell.r}_${cell.c}`);
                if (targetIdx !== undefined && targetIdx !== i && chainT < effTimers[targetIdx]) {
                    effTimers[targetIdx] = chainT;
                    changed = true;
                }
            }
        }
    }

    // Write earliest detonation time into danger map
    for (let i = 0; i < allBombs.length; i++) {
        const t = effTimers[i];
        for (const cell of footprints[i]) {
            if (t < danger[cell.r][cell.c]) {
                danger[cell.r][cell.c] = t;
            }
        }
    }

    return danger;
}

function buildBombOccupancy(state, extraBomb = null) {
    const occ = new Set();
    for (const b of state.bombs) occ.add(`${b.r}_${b.c}`);
    if (extraBomb) occ.add(`${extraBomb.r}_${extraBomb.c}`);
    return occ;
}

function countOpenNeighbors(grid, bombOcc, r, c) {
    let n = 0;
    for (const { dr, dc } of DIRS) {
        const nr = r + dr;
        const nc = c + dc;
        if (inBounds(nr, nc) && grid[nr][nc] === CELL.EMPTY && !bombOcc.has(`${nr}_${nc}`)) {
            n++;
        }
    }
    return n;
}

function findSafestEscape(startR, startC, danger, state, moveTimePerTile, safetyMargin, extraBomb = null) {
    const bombOcc = buildBombOccupancy(state, extraBomb);
    const visited = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(Infinity));
    const queue = [];

    // Starting node
    visited[startR][startC] = 0;
    queue.push({ r: startR, c: startC, dist: 0, firstDr: 0, firstDc: 0 });

    let bestSafe = null;
    let bestFallback = {
        r: startR,
        c: startC,
        dist: 0,
        firstDr: 0,
        firstDc: 0,
        safety: danger[startR][startC],
    };

    let head = 0;
    while (head < queue.length) {
        const cur = queue[head++];
        const arrivalTime = cur.dist * moveTimePerTile;
        const cellDanger = danger[cur.r][cur.c];

        // Evaluate if completely safe!
        if (cellDanger === Infinity) {
            const openness = countOpenNeighbors(state.grid, bombOcc, cur.r, cur.c);
            const centerDist = Math.abs(cur.r - 6) + Math.abs(cur.c - 7);
            const score = -cur.dist * 10 + openness * 2.2 - (state.suddenActive ? centerDist * 1.4 : 0);
            if (!bestSafe || score > bestSafe.score) {
                bestSafe = { ...cur, score };
            }
        } else if (cellDanger > bestFallback.safety + 0.15) {
            bestFallback = { ...cur, safety: cellDanger };
        }

        // Don't search excessively deep during escape
        if (cur.dist >= 12) continue;
        if (bestSafe && cur.dist > bestSafe.dist + 2) continue;

        for (const { dr, dc } of DIRS) {
            const nr = cur.r + dr;
            const nc = cur.c + dc;
            if (!inBounds(nr, nc)) continue;
            if (state.grid[nr][nc] !== CELL.EMPTY) continue;
            if (bombOcc.has(`${nr}_${nc}`)) continue;
            if (state.activeFlames.has(`${nr}_${nc}`)) continue;

            const nextDist = cur.dist + 1;
            if (nextDist >= visited[nr][nc]) continue;

            const nextArrival = nextDist * moveTimePerTile;
            const nextDanger = danger[nr][nc];
            // Must arrive AND be able to traverse before it blows up!
            if (nextDanger <= nextArrival + safetyMargin) continue;

            visited[nr][nc] = nextDist;
            queue.push({
                r: nr,
                c: nc,
                dist: nextDist,
                firstDr: cur.dist === 0 ? dr : cur.firstDr,
                firstDc: cur.dist === 0 ? dc : cur.firstDc,
            });
        }
    }

    if (bestSafe) {
        return {
            foundSafe: true,
            dr: bestSafe.firstDr,
            dc: bestSafe.firstDc,
            targetR: bestSafe.r,
            targetC: bestSafe.c,
            dist: bestSafe.dist,
        };
    }
    return {
        foundSafe: false,
        dr: bestFallback.firstDr,
        dc: bestFallback.firstDc,
        targetR: bestFallback.r,
        targetC: bestFallback.c,
        dist: bestFallback.dist,
    };
}

function canSafelyPlaceBomb(player, state, moveTimePerTile, cfg) {
    if (player.bombsActive >= player.bombCapacity) return false;
    const key = `${player.r}_${player.c}`;
    if (state.bombs.some(b => b.r === player.r && b.c === player.c)) return false;

    const simBomb = {
        r: player.r,
        c: player.c,
        timer: 2.35,
        range: player.bombRange,
    };
    const simDanger = buildDangerMap(state, simBomb);
    const esc = findSafestEscape(
        player.r,
        player.c,
        simDanger,
        state,
        moveTimePerTile,
        cfg.safetyMargin + 0.22,
        simBomb
    );
    // Ensure we can escape well before detonation with plenty of corner-turning margin
    return esc.foundSafe && esc.dist >= 1 && (esc.dist * moveTimePerTile + 0.42) < 1.95;
}

function countSoftBlocksHit(grid, r, c, range) {
    let hits = 0;
    for (const { dr, dc } of DIRS) {
        for (let step = 1; step <= range; step++) {
            const nr = r + dr * step;
            const nc = c + dc * step;
            if (!inBounds(nr, nc)) break;
            if (grid[nr][nc] === CELL.HARD || grid[nr][nc] === CELL.SUDDEN) break;
            if (grid[nr][nc] === CELL.SOFT) {
                hits++;
                break;
            }
        }
    }
    return hits;
}

function enemiesHitByBomb(grid, r, c, range, enemies) {
    const cells = getBombBlastCells(grid, r, c, range);
    const cellSet = new Set(cells.map(p => `${p.r}_${p.c}`));
    let count = 0;
    for (const e of enemies) {
        if (cellSet.has(`${e.r}_${e.c}`)) count++;
    }
    return count;
}

function countReachableSafeTiles(startR, startC, danger, state, extraBomb = null, maxDepth = 5) {
    const bombOcc = buildBombOccupancy(state, extraBomb);
    const visited = new Set([`${startR}_${startC}`]);
    const q = [{ r: startR, c: startC, d: 0 }];
    let safeCount = danger[startR][startC] === Infinity ? 1 : 0;

    while (q.length > 0) {
        const cur = q.shift();
        if (cur.d >= maxDepth) continue;
        for (const { dr, dc } of DIRS) {
            const nr = cur.r + dr;
            const nc = cur.c + dc;
            const k = `${nr}_${nc}`;
            if (!inBounds(nr, nc) || visited.has(k)) continue;
            if (state.grid[nr][nc] !== CELL.EMPTY || bombOcc.has(k)) continue;
            if (state.activeFlames.has(k)) continue;
            visited.add(k);
            if (danger[nr][nc] === Infinity) safeCount++;
            q.push({ r: nr, c: nc, d: cur.d + 1 });
        }
    }
    return safeCount;
}

function findOffensiveKickDir(player, state, danger, enemies) {
    if (!player.canKick) return null;
    for (const { dr, dc } of DIRS) {
        const br = player.r + dr;
        const bc = player.c + dc;
        const bomb = state.bombs.find(b => b.r === br && b.c === bc && !b.sliding);
        if (!bomb) continue;
        // Check where bomb would slide
        let sr = br;
        let sc = bc;
        let steps = 0;
        while (steps < 10) {
            const nr = sr + dr;
            const nc = sc + dc;
            if (!inBounds(nr, nc) || state.grid[nr][nc] !== CELL.EMPTY) break;
            if (state.bombs.some(ob => ob !== bomb && ob.r === nr && ob.c === nc)) break;
            sr = nr;
            sc = nc;
            steps++;
            // Check if an enemy is right in front or within blast range of this tile
            for (const e of enemies) {
                if (Math.abs(e.r - sr) + Math.abs(e.c - sc) <= 1) {
                    if (danger[br][bc] > 0.35) {
                        return { dr, dc };
                    }
                }
            }
        }
    }
    return null;
}

export class BombermanAI {
    constructor(difficulty = 'normal') {
        this.difficulty = difficulty;
        this.thinkTimer = Math.random() * 0.1;
        this.desiredStep = { dr: 0, dc: 0 };
        this.targetTile = null;
        this.wantBomb = false;
    }

    setDifficulty(diff) {
        this.difficulty = diff;
    }

    update(player, state, dt) {
        const cfg = DIFFICULTY_CFG[this.difficulty] || DIFFICULTY_CFG.normal;
        this.thinkTimer -= dt;
        this.wantBomb = false;

        const moveTimePerTile = CELL_SIZE / Math.max(2.5, player.speed);
        const danger = buildDangerMap(state);
        const standingInDanger = danger[player.r][player.c] < Infinity;

        // Immediate emergency re-think whenever in danger or entering danger!
        const nextR = player.r + this.desiredStep.dr;
        const nextC = player.c + this.desiredStep.dc;
        const nextIsDangerous =
            (this.desiredStep.dr !== 0 || this.desiredStep.dc !== 0) &&
            (!inBounds(nextR, nextC) || danger[nextR][nextC] < Infinity);

        if (this.thinkTimer <= 0 || standingInDanger || nextIsDangerous) {
            this.thinkTimer = cfg.thinkInterval * (0.8 + Math.random() * 0.4);
            this._decide(player, state, danger, moveTimePerTile, cfg);
        }

        // Convert desired tile step into smooth continuous input vector with crisp corridor alignment!
        let moveX = 0;
        let moveZ = 0;
        const { dr, dc } = this.desiredStep;

        if (dr !== 0 || dc !== 0) {
            const targetR = player.r + dr;
            const targetC = player.c + dc;
            if (inBounds(targetR, targetC)) {
                const curWorld = gridToWorld(player.r, player.c);

                // Align cleanly to corridor centerline BEFORE turning a 90° corner so we never snag on pillars!
                if (dr !== 0) {
                    const alignX = curWorld.x - player.x;
                    if (Math.abs(alignX) > 0.30) {
                        moveX = Math.sign(alignX);
                        moveZ = Math.sign(dr) * 0.22;
                    } else {
                        moveZ = Math.sign(dr);
                        if (Math.abs(alignX) > 0.08) moveX = Math.sign(alignX) * 0.65;
                    }
                } else {
                    const alignZ = curWorld.z - player.z;
                    if (Math.abs(alignZ) > 0.30) {
                        moveZ = Math.sign(alignZ);
                        moveX = Math.sign(dc) * 0.22;
                    } else {
                        moveX = Math.sign(dc);
                        if (Math.abs(alignZ) > 0.08) moveZ = Math.sign(alignZ) * 0.65;
                    }
                }
                const len = Math.hypot(moveX, moveZ);
                if (len > 1) {
                    moveX /= len;
                    moveZ /= len;
                }
            }
        } else {
            // Gently center inside current tile when resting/waiting for blast to clear
            const curWorld = gridToWorld(player.r, player.c);
            const dx = curWorld.x - player.x;
            const dz = curWorld.z - player.z;
            if (Math.abs(dx) > 0.14) moveX = Math.sign(dx) * 0.7;
            if (Math.abs(dz) > 0.14) moveZ = Math.sign(dz) * 0.7;
        }

        return {
            moveX,
            moveZ,
            placeBomb: this.wantBomb,
        };
    }

    _decide(player, state, danger, moveTimePerTile, cfg) {
        const enemies = state.players.filter(p => p.alive && p.index !== player.index);
        const bombOcc = buildBombOccupancy(state);

        // --- PRIORITY 1: SURVIVAL (escape blast / sudden death!) ---
        if (danger[player.r][player.c] < Infinity) {
            const esc = findSafestEscape(
                player.r,
                player.c,
                danger,
                state,
                moveTimePerTile,
                cfg.safetyMargin
            );
            if (esc.foundSafe) {
                this.desiredStep = { dr: esc.dr, dc: esc.dc };
                return;
            }
            // Trapped?! If we have Bomb Kick, kick an adjacent bomb to open a path!
            if (player.canKick && cfg.useKick) {
                for (const { dr, dc } of DIRS) {
                    const nr = player.r + dr;
                    const nc = player.c + dc;
                    const adjBomb = state.bombs.find(b => b.r === nr && b.c === nc && !b.sliding);
                    const beyondR = nr + dr;
                    const beyondC = nc + dc;
                    if (adjBomb && inBounds(beyondR, beyondC) && state.grid[beyondR][beyondC] === CELL.EMPTY) {
                        this.desiredStep = { dr, dc };
                        return;
                    }
                }
            }
            this.desiredStep = { dr: esc.dr, dc: esc.dc };
            return;
        }

        // Occasional human-like hesitation on Easy difficulty
        if (cfg.mistakeChance > 0 && Math.random() < cfg.mistakeChance) {
            this.desiredStep = { dr: 0, dc: 0 };
            return;
        }

        // --- PRIORITY 2: OFFENSIVE BOMB KICK ---
        if (cfg.useKick && player.canKick) {
            const kickDir = findOffensiveKickDir(player, state, danger, enemies);
            if (kickDir) {
                this.desiredStep = kickDir;
                return;
            }
        }

        // --- PRIORITY 3: CHECK IF DROPPING A BOMB RIGHT HERE IS GREAT ---
        const canDrop = canSafelyPlaceBomb(player, state, moveTimePerTile, cfg);
        if (canDrop) {
            const hitsEnemy = enemiesHitByBomb(state.grid, player.r, player.c, player.bombRange, enemies);
            let trapsEnemy = false;

            if (cfg.trapAnalysis && enemies.length > 0) {
                const simBomb = { r: player.r, c: player.c, timer: 2.35, range: player.bombRange };
                const simDanger = buildDangerMap(state, simBomb);
                for (const e of enemies) {
                    const distToE = Math.abs(e.r - player.r) + Math.abs(e.c - player.c);
                    if (distToE <= player.bombRange + 2) {
                        const before = countReachableSafeTiles(e.r, e.c, danger, state, null, 4);
                        const after = countReachableSafeTiles(e.r, e.c, simDanger, state, simBomb, 4);
                        if (after === 0 || (before >= 3 && after <= 1)) {
                            trapsEnemy = true;
                            break;
                        }
                    }
                }
            }

            if (hitsEnemy > 0 || trapsEnemy) {
                this.wantBomb = true;
                // Immediately begin escaping the bomb we're about to drop!
                const simBomb = { r: player.r, c: player.c, timer: 2.35, range: player.bombRange };
                const simDanger = buildDangerMap(state, simBomb);
                const esc = findSafestEscape(player.r, player.c, simDanger, state, moveTimePerTile, cfg.safetyMargin, simBomb);
                this.desiredStep = { dr: esc.dr, dc: esc.dc };
                return;
            }

            // Check if a juicy powerup is right next to us before dropping a farming bomb
            let immediatePowerup = false;
            for (const { dr, dc } of DIRS) {
                const nr = player.r + dr;
                const nc = player.c + dc;
                if (state.powerups.has(`${nr}_${nc}`) && danger[nr][nc] === Infinity) {
                    immediatePowerup = true;
                    break;
                }
            }

            if (!immediatePowerup) {
                const cratesHit = countSoftBlocksHit(state.grid, player.r, player.c, player.bombRange);
                if (cratesHit > 0) {
                    // Drop bomb to clear crates & find power-ups!
                    this.wantBomb = true;
                    const simBomb = { r: player.r, c: player.c, timer: 2.35, range: player.bombRange };
                    const simDanger = buildDangerMap(state, simBomb);
                    const esc = findSafestEscape(player.r, player.c, simDanger, state, moveTimePerTile, cfg.safetyMargin, simBomb);
                    this.desiredStep = { dr: esc.dr, dc: esc.dc };
                    return;
                }
            }
        }

        // --- PRIORITY 4: SAFE BFS GOAL EVALUATION ---
        const visited = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(false));
        visited[player.r][player.c] = true;
        const queue = [{ r: player.r, c: player.c, dist: 0, firstDr: 0, firstDc: 0 }];

        let bestGoal = null;
        let head = 0;

        while (head < queue.length) {
            const cur = queue[head++];

            if (cur.dist > 0) {
                let score = -cur.dist * 7.5;
                const key = `${cur.r}_${cur.c}`;

                // 4a. Power-up collection
                const pu = state.powerups.get(key);
                if (pu) {
                    let val = 135;
                    if (pu.type === 'shield') val = player.hasShield ? 30 : 155;
                    else if (pu.type === 'kick') val = player.canKick ? 20 : 148;
                    else if (pu.type === 'speed' && player.speedLevel >= 4) val = 45;
                    score += val;
                }

                // 4b. Attack line against enemies
                if (enemies.length > 0) {
                    const hitE = enemiesHitByBomb(state.grid, cur.r, cur.c, player.bombRange, enemies);
                    if (hitE > 0) {
                        score += (95 + hitE * 30) * cfg.aggression;
                    }
                    // General pursuit pressure toward closest enemy
                    let minEnemyDist = Infinity;
                    for (const e of enemies) {
                        const d = Math.abs(e.r - cur.r) + Math.abs(e.c - cur.c);
                        if (d < minEnemyDist) minEnemyDist = d;
                    }
                    score += Math.max(0, 26 - minEnemyDist * 2.1) * cfg.aggression;
                }

                // 4c. Crate breaking spot
                if (player.bombsActive < player.bombCapacity) {
                    const softHits = countSoftBlocksHit(state.grid, cur.r, cur.c, player.bombRange);
                    if (softHits > 0) {
                        score += 46 + softHits * 20;
                    }
                }

                // 4d. Sudden Death center preference
                if (state.suddenActive) {
                    const cDist = Math.abs(cur.r - 6) + Math.abs(cur.c - 7);
                    score += Math.max(0, 42 - cDist * 6.5);
                }

                // 4e. Slight preference for open tiles (avoid dead-end corners)
                score += countOpenNeighbors(state.grid, bombOcc, cur.r, cur.c) * 2.5;

                if (!bestGoal || score > bestGoal.score) {
                    bestGoal = { ...cur, score };
                }
            }

            if (cur.dist >= cfg.searchDepth) continue;

            for (const { dr, dc } of DIRS) {
                const nr = cur.r + dr;
                const nc = cur.c + dc;
                if (!inBounds(nr, nc) || visited[nr][nc]) continue;
                if (state.grid[nr][nc] !== CELL.EMPTY) continue;
                if (bombOcc.has(`${nr}_${nc}`)) continue;
                if (state.activeFlames.has(`${nr}_${nc}`)) continue;
                // Only walk into completely safe cells when not in emergency
                if (danger[nr][nc] < Infinity) continue;

                visited[nr][nc] = true;
                queue.push({
                    r: nr,
                    c: nc,
                    dist: cur.dist + 1,
                    firstDr: cur.dist === 0 ? dr : cur.firstDr,
                    firstDc: cur.dist === 0 ? dc : cur.firstDc,
                });
            }
        }

        if (bestGoal && bestGoal.score > -4) {
            this.desiredStep = { dr: bestGoal.firstDr, dc: bestGoal.firstDc };
        } else {
            this.desiredStep = { dr: 0, dc: 0 };
        }
    }
}
