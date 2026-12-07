class DependencyAnalyzer {
    constructor(graph) {
        this.graph = graph
    }

    build_adjacency() {
        const adjacency_map = new Map()

        this.graph.get_nodes().forEach(node => {
            adjacency_map.set(node.name, [])
        })

        this.graph.get_dependencies().forEach(dependency => {
            adjacency_map.get(dependency.from).push(dependency.to)

            if (!dependency.directed) {
                adjacency_map.get(dependency.to).push(dependency.from)
            }
        })

        return adjacency_map
    }

    find_dependencies_bfs(start_node) {
        const adjacency_map = this.build_adjacency()
        if (!adjacency_map.has(start_node)) return []

        const visited_set = new Set([start_node])
        let current_level = [start_node]
        const levels_list = []

        while (current_level.length > 0) {
            const next_level = []

            current_level.forEach(current_node => {
                adjacency_map.get(current_node).forEach(neighbor_node => {
                    if (!visited_set.has(neighbor_node)) {
                        visited_set.add(neighbor_node)
                        next_level.push(neighbor_node)
                    }
                })
            })

            if (next_level.length > 0) {
                levels_list.push(next_level)
            }

            current_level = next_level
        }

        return levels_list
    }

    find_dependencies_dfs(start_node) {
        const adjacency_map = this.build_adjacency()
        if (!adjacency_map.has(start_node)) return new Set()

        const visited_set = new Set()

        const dfs_visit = (current_node) => {
            adjacency_map.get(current_node).forEach(neighbor_node => {
                if (!visited_set.has(neighbor_node)) {
                    visited_set.add(neighbor_node)
                    dfs_visit(neighbor_node)
                }
            })
        }

        dfs_visit(start_node)

        return visited_set
    }
}

module.exports = { DependencyAnalyzer }