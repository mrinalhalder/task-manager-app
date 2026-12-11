export function normalizeText(str = "") {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

export function getBestTask(allTasks, query) {
    const newQuery = normalizeText(query);
    if (!newQuery) return null;

    let bestTaskTitle = null;
    let bestScore = 0;

    for (const task of allTasks) {
        const title = normalizeText(task.title);
        const score = getSimilarityScore(newQuery, title);

        if (score > bestScore) {
            bestScore = score;
            bestTaskTitle = task.title;
        }
    }

    return bestScore >= 3 ? bestTaskTitle : null;
}

export function getSimilarityScore(query, title) {
    const words = title.split(/[^a-z0-9]+/).filter(Boolean);
    let score = 0;

    for (const word of words) {
        if (query[0] && word[0] && query[0] === word[0]) {
            score += 1.5;
        }

        for (let i = 0; i < query.length - 1; i++) {
            const pair = query.slice(i, i + 2);
            if (word.includes(pair)) {
                score += 2;
            }
        }
    }

    return score;
}
