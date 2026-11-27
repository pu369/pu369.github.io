importScripts('flexsearch.bundle.js');

let index = null;
let isBuilding = false;
// Recommended settings for a large index
const INDEX_OPT = {
    preset: "balance",
    tokenize: "forward", // switch to "strict" if you do not need prefix matching, it uses far less memory
    doc: {
        id: "id",
        field: "text"
    }
};
const BATCH_SIZE = 800;    // items per batch: 300-500 for long text, up to 1000 for short
const MAX_TEXT_LEN = 8000; // cap per document so huge text cannot slow down tokenizing

self.onmessage = async function (e) {
    const { type, payload } = e.data;

    if (type === "init") {
        if (isBuilding) {
            self.postMessage({ type: "error", msg: "Index is still building, new init refused" });
            return;
        }
        isBuilding = true;

        try {
            // Drop the old index. Newer FlexSearch frees memory better with destroy() than with clear().
            if (index) {
                index.destroy();
                index = null;
            }
            index = new FlexSearch.Index(INDEX_OPT);

            const rawList = payload;
            const total = rawList.length;
            let ptr = 0;

            function nextBatch() {
                const end = Math.min(ptr + BATCH_SIZE, total);
                for (; ptr < end; ptr++) {
                    const item = rawList[ptr];
                    let text = (item.title + " " + item.text).trim();
                    // Truncate overlong text to protect tokenizing speed
                    if (text.length > MAX_TEXT_LEN) {
                        text = text.slice(0, MAX_TEXT_LEN);
                    }
                    index.add(ptr, text);
                }

                // Report progress
                self.postMessage({
                    type: "progress",
                    payload: { loaded: ptr, total, percent: (ptr / total * 100).toFixed(1) }
                });

                if (ptr < total) {
                    // Yield the worker loop so waiting search messages can run
                    setTimeout(nextBatch, 0);
                } else {
                    isBuilding = false;
                    self.postMessage({ type: "ready" });
                }
            }
            nextBatch();
        } catch (err) {
            isBuilding = false;
            self.postMessage({ type: "error", msg: err.message });
        }
    } else if (type === "search") {
        if (!index || isBuilding) {
            self.postMessage({ type: "results", ids: [] });
            return;
        }
        const { query, limit = 50 } = payload;
        // Cap the result count; posting thousands of ids at once stalls postMessage
        const ids = index.search(query, limit);
        self.postMessage({ type: "results", ids });
    } else if (type === "destroy") {
        if (index) {
            index.destroy();
            index = null;
        }
        self.postMessage({ type: "destroyed" });
    }
};
