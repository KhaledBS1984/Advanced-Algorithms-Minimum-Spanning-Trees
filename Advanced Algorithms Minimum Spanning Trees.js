class DisjointSet {
    constructor(vertices) {
        this.parent = {};
        this.rank = {};

        // Initialize each vertex as its own independent set parent
        vertices.forEach(v => {
            this.parent[v] = v;
            this.rank[v] = 0;
        });
    }

    /**
     * Find operation with structural path compression
     */
    find(i) {
        if (this.parent[i] === i) {
            return i;
        }
        // Recursively cache and compress path to point straight to root node
        this.parent[i] = this.find(this.parent[i]);
        return this.parent[i];
    }

    /**
     * Union operation optimized by structural rank tracking
     * @returns {boolean} True if sets were successfully merged, false if they already shared roots
     */
    union(i, j) {
        const rootI = this.find(i);
        const rootJ = this.find(j);

        if (rootI === rootJ) return false; // Cycle detected if they share roots

        // Attach smaller rank tree under root of higher rank tree
        if (this.rank[rootI] < this.rank[rootJ]) {
            this.parent[rootI] = rootJ;
        } else if (this.rank[rootI] > this.rank[rootJ]) {
            this.parent[rootJ] = rootI;
        } else {
            this.parent[rootJ] = rootI;
            this.rank[rootI]++;
        }
        return true;
    }
}

class CableNetworkOptimizer {
    constructor() {
        this.vertices = new Set();
        this.edges = [];
    }

    /**
     * Dynamically register a computer node to the local grid
     * @param {string} name 
     */
    addComputer(name) {
        this.vertices.add(name);
    }

    /**
     * Register a potential layout path connection with weighted cost parameters
     * @param {string} compA 
     * @param {string} compB 
     * @param {number} cost 
     */
    addConnection(compA, compB, cost) {
        this.addComputer(compA);
        this.addComputer(compB);
        this.edges.push({ src: compA, dest: compB, cost: cost });
    }

    /**
     * Construct the Minimum Spanning Tree (MST) using Kruskal's Algorithm
     */
    optimizeCableLayout() {
        const mst = [];
        let totalNetworkCost = 0;

        // 1. Core Kruskal requirement: Sort ALL edges by cost ascending
        const sortedEdges = [...this.edges].sort((a, b) => a.cost - b.cost);

        // 2. Initialize our Disjoint Set mapper tracking graph components
        const ds = new DisjointSet(Array.from(this.vertices));

        // 3. Iterate through sorted connections and safely bridge disjoint networks
        for (let i = 0; i < sortedEdges.length; i++) {
            const edge = sortedEdges[i];
            
            // If union is successful, it means src and dest weren't already connected
            if (ds.union(edge.src, edge.dest)) {
                mst.push(edge);
                totalNetworkCost += edge.cost;

                // Optimization Breakout: An MST always has exactly (V - 1) edges
                if (mst.length === this.vertices.size - 1) break;
            }
        }

        // Verification guard case for disconnected office nodes
        if (mst.length !== this.vertices.size - 1 && this.vertices.size > 0) {
            console.log("⚠️ Warning: Network isolated. Some computers cannot be physically reached.");
        }

        return {
            selectedConnections: mst,
            totalCost: totalNetworkCost
        };
    }

    /**
     * Print layout log reports natively to console
     */
    printOptimizedReport() {
        const result = this.optimizeCableLayout();
        
        console.log("\n=============================================");
        console.log("       OPTIMIZED OFFICE CABLE LAYOUT         ");
        console.log("=============================================");
        console.log("Selected Connections:");
        
        result.selectedConnections.forEach(link => {
            console.log(`  💻 ${link.src} <----> 💻 ${link.dest}  |  Cost: $${link.cost}`);
        });
        
        console.log("---------------------------------------------");
        console.log(`Total Optimal Structural Network Cost: $${result.totalCost}`);
        console.log("=============================================\n");
    }
}