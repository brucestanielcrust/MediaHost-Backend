const express = require("express")
const cors = require("cors")
const fs = require("fs")
const multer = require("multer")
const app = express()
const port = 3000
const { getFilesInDirectory } = require('./utils')

/**
 * - GET request all available files on page load
 * - Add links for each of the files
 * - When clicking on a link, the name of the resource should be available to GET from the server
 */

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, 'media/images/')
	},
	filename: function (req, file, cb) {
		cb(null, Date.now() + '-' + file.originalname)
	}
})

const upload = multer({ storage: storage })

app.use(cors())

app.get("/", (req, res, next) => {
	try {
		res.send("Hello World!")
	} catch (e) {
		next(e)
	}
})

app.get("/files", (req, res, next) => {
	try {
		const videos = getFilesInDirectory("videos")
		const images = getFilesInDirectory("images")
		const audio = getFilesInDirectory("audio")

		console.log(`Returning ${images.length} images`)

		const data = {
			videos: videos,
			images: images,
			audio: audio
		}

		res.send(data)
	} catch (e) {
		next(e)
	}
})

app.get("/download/image/:resourceName", (req, res, next) => {
	try {
		console.log("Trying to get resource name")
		const resourceName = req.params.resourceName
		const filepath = `${__dirname}/media/images/${resourceName}`
		console.log("FILEPATH!@")
		console.log(filepath)

		if (!resourceName || resourceName.includes("..")) {
			return res.status(400).send("Invalid filename")
		}

		res.download(filepath, resourceName, (err) => {
			if (err) {
				console.error(err)
				res.status(404).send("File not found")
			}
		})
	} catch (e) {
		console.log("EROROROROORORORO")
		next(e)
	}
})

app.get("/images/:resourceName", (req, res, next) => {
	const resourceName = req.params.resourceName

	res.sendFile(`${__dirname}/media/images/${resourceName}`)
})

app.post("/upload/image", upload.any("file"), (req, res, next) => {
	if (req.files) {
		res.json({ message: "Image has been uploaded successfully" })
	}
})

app.delete("/delete/image/:resourceName", (req, res, next) => {
	try {
		console.log(`Deleting image: ${req.params.resourceName}`)
		const filePath = `${__dirname}/media/images/${req.params.resourceName}`
		fs.unlink(filePath, (err) => {
			if (err) return next(err)
		})
		res.json({ message: "Image has been deleted successfully" })
	} catch (e) {
		next(e)
	}
})

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`)
})
