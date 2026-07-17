const fs = require("fs")

const getAllFiles = () => {
	return fs.readdirSync(`${__dirname}/media/`, { recursive: true })
}

const getFilesInDirectory = (directoryName) => {
	return fs.readdirSync(`${__dirname}/media/${directoryName}`)
}

module.exports = {
    getAllFiles,
    getFilesInDirectory
}