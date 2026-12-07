const fs = require("fs")
const readline = require("readline")

const read_requirements = (filePath) => {
    return new Promise((resolve, reject) => {
        const rl = readline.createInterface({
            input: fs.createReadStream(filePath, { encoding: "utf-8" }),
            crlfDelay: Infinity
        })
        const requirements = []
        rl.on("line", line => requirements.push(line))
        rl.on("close", () => resolve(requirements))
        rl.on("error", reject)
    })
}

module.exports = { read_requirements }