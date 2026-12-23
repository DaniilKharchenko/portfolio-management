const model = require('../models/profileModel');
const notFound = res => res.status(404).json({error: 'Profile not found'});
exports.getAllProfiles = (req, res) => res.json(model.getAll());
exports.getProfile = (req, res) => {
 const profile = model.getById(Number(req.params.id));
return profile ? res.json(profile) : notFound(res); };
exports.createProfile = (req, res) => res.status(201).json(model.create(req.profileData));
exports.updateProfile = (req, res) =>
{ const profile = model.update(Number(req.params.id), req.profileData);
 return profile ? res.json(profile) : notFound(res); };
exports.deleteProfile = (req, res) => model.remove(Number(req.params.id)) ? res.json({message: 'Profile deleted'}) :
 notFound(res);
