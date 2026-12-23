module.exports = (req, res, next) => {
    const fields = ['name', 'email', 'title', 'biography'];
    const data = {};
    for (const field of fields) {
        if (typeof req.body?.[field] !== 'string' || !req.body[field].trim()) {
            return res.status(400).json({error: `${field} is required and must be a non-empty string`});
        }
        data[field] = req.body[field].trim();
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return res.status(400).json({error: 'Invalid email'});
    req.profileData = data;
    next();
};
