const User = require("../models/User");
//afficher tout les users
exports.getAllUsers = async (_req, res) => {
  try {
    const listUsers = await User.find().select("-password");
    res.status(200).json({ msg: "liste des utilisateurs", listUsers });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible d'afficher les utilisateurs" }] });
  }
};

//un user
exports.getOneUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToGet = await User.findById(id).select("-password");
    if (!userToGet) {
      return res.status(404).json({ errors: [{ msg: "Cet utilisateur n'existe pas!" }] });
    }
    res.status(200).json({ msg: "l'utilisateur est:", user: userToGet });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de trouver l'utilisateur" }] });
  }
};

//delete User
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToDelete = await User.findByIdAndDelete(id);
    if (!userToDelete)
      return res.status(404).json({ errors: [{ msg: "L'utilisateur n'existe pas!" }] });
    res.status(200).json({ msg: "Suppression réussie!", user: userToDelete });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de supprimer l'utilisateur" }] });
  }
};
