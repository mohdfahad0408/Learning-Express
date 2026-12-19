const express = require("express")

const router = express.Router()
const { handleCreateNewUser, handleGetAllUsers, handlegetUserById, handleUpdateUserById, handleDeleteUserById } = require("../controllers/user")



router.route("/")
    .get(handleGetAllUsers)
    .post(handleCreateNewUser)


router.route("/:id")
    .get(handlegetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById)
    .put((req, res) => {
        res.status(501).json({ "message": "Not Implemented" })
    })


module.exports = router;