// import multer from "multer"
// // multer is used when the data is coming in the form of photo or file from frontend and we have to store it's url and all

// const strorage = multer.memoryStorage()
// export const singleUpload = multer({strorage}).single("file")


import multer from "multer";

const storage = multer.memoryStorage();
export const singleUpload = multer({storage}).single("file");