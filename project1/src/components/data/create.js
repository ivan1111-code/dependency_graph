class Node {
    static id = 1
    constructor(name) {
        this.id = Node.id
        this.name = name
        Node.id++
    }
}

class Dependency {
    static id = 1
    constructor(from, to, directed) {
        this.id = Dependency.id
        this.from = from
        this.to = to
        this.directed = directed
        Dependency.id++
    }
}

class DependencyGraph {
    constructor() {
        this.nodes = []
        this.dependencies = []
        this.is_connected = false
    }
    get_nodes() {
        return this.nodes
    }
    set_nodes(node) {
        this.nodes = [...this.nodes, node]
    }
    get_dependencies() {
        return this.dependencies
    }
    set_dependencies(dependency) {
        this.dependencies = [...this.dependencies, dependency]
    }
    get_is_connected() {
        return this.is_connected
    }
    set_is_connected(is_connected) {
        this.is_connected = is_connected
    }
    add_node(name) {
        const isExists = this.nodes.find(item => item.name === name)
        if (isExists) return
        const node = new Node(name)
        this.set_nodes(node)
    }
    add_dependency(from, to, directed) {
        const node_from = this.get_nodes().find(node => node.name === from)
        const node_to = this.get_nodes().find(node => node.name === to)
        if (!node_from || !node_to) return
        const dependency = new Dependency(from, to, directed)
        this.set_dependencies(dependency)
    }
    is_graph_connected() {
        const nodes = this.get_nodes()
        if (nodes.length === 0) {
            this.set_is_connected(true)
            return true
        }

        const adjacency = new Map()
        nodes.forEach(node => adjacency.set(node.name, []))

        this.get_dependencies().forEach(dep => {
            adjacency.get(dep.from).push(dep.to)
            adjacency.get(dep.to).push(dep.from)
        })

        const visited = new Set([nodes[0].name])
        const queue = [nodes[0].name]

        while (queue.length > 0) {
            const current = queue.shift()
            adjacency.get(current).forEach(neighbor => {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor)
                    queue.push(neighbor)
                }
            })
        }

        const result = visited.size === nodes.length
        return result
    }
    is_acyclic() {
        const nodes = this.get_nodes()
        if (nodes.length === 0) return true

        const adjacency = new Map()
        const inDegree = new Map()

        nodes.forEach(node => {
            adjacency.set(node.name, [])
            inDegree.set(node.name, 0)
        })

        this.get_dependencies().forEach(dep => {
            adjacency.get(dep.from).push(dep.to)
            inDegree.set(dep.to, inDegree.get(dep.to) + 1)

            if (!dep.directed) {
                adjacency.get(dep.to).push(dep.from)
                inDegree.set(dep.from, inDegree.get(dep.from) + 1)
            }
        })

        const queue = nodes
            .map(node => node.name)
            .filter(name => inDegree.get(name) === 0)

        let visitedCount = 0

        while (queue.length > 0) {
            const current = queue.shift()
            visitedCount++

            adjacency.get(current).forEach(neighbor => {
                inDegree.set(neighbor, inDegree.get(neighbor) - 1)
                if (inDegree.get(neighbor) === 0) {
                    queue.push(neighbor)
                }
            })
        }

        return visitedCount === nodes.length
    }
    get_topological_order() {
        const nodes = this.get_nodes()
        if (nodes.length === 0) return []

        const adjacency = new Map()
        const inDegree = new Map()

        nodes.forEach(node => {
            adjacency.set(node.name, [])
            inDegree.set(node.name, 0)
        })

        this.get_dependencies().forEach(dep => {
            adjacency.get(dep.from).push(dep.to)
            inDegree.set(dep.to, inDegree.get(dep.to) + 1)

            if (!dep.directed) {
                adjacency.get(dep.to).push(dep.from)
                inDegree.set(dep.from, inDegree.get(dep.from) + 1)
            }
        })

        const queue = nodes
            .map(node => node.name)
            .filter(name => inDegree.get(name) === 0)

        const order = []

        while (queue.length > 0) {
            const current = queue.shift()
            order.push(current)

            adjacency.get(current).forEach(neighbor => {
                inDegree.set(neighbor, inDegree.get(neighbor) - 1)
                if (inDegree.get(neighbor) === 0) {
                    queue.push(neighbor)
                }
            })
        }

        return order.length === nodes.length ? order : null
    }
}

const get_components_info = (line) => {
    const check = line.split("->")
    if (check.length === 1) {
        const components = line.split("-")
        return { a: components[0], b: components[1], directed: false}
    } else  {
        return { a: check[0], b: check[1], directed: true}
    }
}

const create_graph = (lines) => {
    const dependency_graph = new DependencyGraph()
    lines.forEach((line) => {
        const { a, b, directed } = get_components_info(line)
        dependency_graph.add_node(a)
        dependency_graph.add_node(b)
        dependency_graph.add_dependency(a, b, directed)
    })
    const is_connected = dependency_graph.is_graph_connected()
    dependency_graph.set_is_connected(is_connected)
    return dependency_graph
}

module.exports = { create_graph, DependencyGraph }