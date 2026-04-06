const { check, validationResult } = require("express-validator");

exports.registerValidation = () => [
  check("name", "Le nom est obligatoire").notEmpty(),
  check("email", "Entrer un email valide").isEmail(),
  check(
    "password",
    "Le mot de passe doit contenir entre 5 et 15 caractères"
  ).isLength({ min: 5, max: 15 }),
];

exports.loginValidation = () => [
  check("email", "Entrer un email valide").isEmail(),
  check(
    "password",
    "Le mot de passe doit contenir entre 5 et 15 caractères"
  ).isLength({ min: 5, max: 15 }),
];

exports.productValidation = () => [
  check("title", "Le titre est obligatoire").notEmpty(),
  check("title", "Le titre doit contenir au moins 3 caractères").isLength({ min: 3 }),
  check("price")
    .optional({ checkFalsy: true })
    .isNumeric().withMessage("Le prix doit être un nombre")
    .isFloat({ min: 0 }).withMessage("Le prix ne peut pas être négatif"),
  check("description")
    .optional({ checkFalsy: true })
    .isLength({ max: 500 }).withMessage("La description ne peut pas dépasser 500 caractères"),
  check("duree")
    .optional({ checkFalsy: true })
    .notEmpty().withMessage("La durée ne peut pas être vide"),
];

exports.validation = (req, res, next) => {
  const errors = validationResult(req);
  errors.isEmpty() ? next() : res.status(400).json({ errors: errors.array() });
};
