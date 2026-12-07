const { read_requirements } = require("./components/data/read")
const { create_graph } = require("./components/data/create")
const { print_graph } = require("./components/visual/print")
const { DependencyAnalyzer } = require("./components/graph/analyzer")

const main = async () => {
    const lines = await read_requirements("./graph_requirements.txt")
    let dependency_graph = create_graph(lines)
    print_graph(dependency_graph)

    const is_acyclic = dependency_graph.is_acyclic()
    console.log("is graph acyclic: " + is_acyclic)

    const topological_order = dependency_graph.get_topological_order()
    console.log("topological order: " + topological_order)

    const dependency_analyzer = new DependencyAnalyzer(dependency_graph)

    const nodes = dependency_graph.get_nodes()
    const start_node = nodes[0].name

    const bfs = dependency_analyzer.find_dependencies_bfs(start_node)
    const dfs = dependency_analyzer.find_dependencies_dfs(start_node)
    console.log("BFS for " + start_node + ": " + bfs)
    console.log("DFS for " + start_node + ": " + JSON.stringify([...dfs], null, 4))
}

main()