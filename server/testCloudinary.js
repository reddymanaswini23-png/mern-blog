require("dotenv").config();
const path = require("path");
const cloudinary = require("./config/cloudinary");

(async () => {
  try {
    console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
    console.log("API Key:", process.env.CLOUDINARY_API_KEY);

    const imagePath = path.join(__dirname, "uploads", "1783259783238.jpg");

    console.log("Uploading:", imagePath);

    const result = await cloudinary.uploader.upload(imagePath, {
      folder: "mern-blog",
      resource_type: "auto",
    });

    console.log("SUCCESS!");
    console.dir(result, { depth: null });

  } catch (err) {
    console.log("========= FULL ERROR =========");

    console.dir(err, { depth: null });

    if (err.response) {
      console.log("Response:");
      console.dir(err.response, { depth: null });
    }

    if (err.error) {
      console.log("Error:");
      console.dir(err.error, { depth: null });
    }
  }
})();