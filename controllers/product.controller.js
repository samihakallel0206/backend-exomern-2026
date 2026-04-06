const Product = require("../models/Product");
//!CREATE
exports.addProd = async (req, res) => {
  try {
    const newProd = new Product({ ...req.body, addedBy: req.user._id });
    await newProd.save();
    res.status(201).json({
      msg: "Produit rajouté avec succès",
      newProd,
    });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Problème lors du rajout de ce produit" }] });
  }
};

//!READ
// All
exports.getAllProd = async (req, res) => {
  try {
    const listProd = await Product.find();
    res.status(200).json({ msg: "Liste de tous les produits", listProd });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible d'afficher les produits" }] });
  }
};
//one
exports.getOneProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToGet = await Product.findById(id);
    if (!prodToGet) return res.status(404).json({ errors: [{ msg: "Produit non trouvé" }] });
    res.status(200).json({ msg: "Le produit recherché est: ", prodToGet });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de trouver le produit" }] });
  }
};
//ses prod
exports.getMyProd = async (req, res) => {
  try {
    const maListProd = await Product.find({ addedBy: req.user._id });
    if (!maListProd)
      return res.status(404).json({ errors: [{ msg: "Vous n'avez pas de produits" }] });
    res.status(200).json({ msg: "Liste de vos produits", maListProd });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de trouver vos produits" }] });
  }
};
//!UPDATE
exports.updateProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToFind = await Product.findById(id);
    if (!prodToFind)
      return res.status(404).json({ errors: [{ msg: "Produit non trouvé!" }] });
    if (prodToFind.addedBy.toString() !== req.user._id.toString())
      return res.status(403).json({ errors: [{ msg: "Tu n'as pas le droit de mettre à jour ce produit" }] });
    const prodToUpdate = await Product.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true },
    );
    res.status(200).json({ msg: "Produit mis à jour", prodToUpdate });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de mettre à jour ce produit" }] });
  }
};

//!DELETE
exports.deleteProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToFind = await Product.findById(id);
    if (!prodToFind) {
      return res.status(404).json({ errors: [{ msg: "Le produit n'existe pas" }] });
    }
    if (prodToFind.addedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ errors: [{ msg: "Tu n'as pas le droit de supprimer ce produit!" }] });
    }
    await Product.findByIdAndDelete(id);
    res.status(200).json({ msg: "Produit supprimé!", prodToFind });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Impossible de supprimer ce produit" }] });
  }
};
