const profiles = [{id: 1,
 name: 'Daniil Kharchenko',
  email: 'daniil@example.com',
  title: 'Software Developer',
   biography: 'Student at Astana IT University'
    }];
let nextId = 2;
exports.getAll = () => profiles;
exports.getById = id => profiles.find(p => p.id === id);
exports.create = data => {
 const profile = {id: nextId++, ...data};
  profiles.push(profile); return profile; };
exports.update = (id, data) => {
 const profile = exports.getById(id);
 return profile ? Object.assign(profile, data) :
  null; };
exports.remove = id => {
const index = profiles.findIndex(p => p.id === id);
 if (index === -1) return false;
  profiles.splice(index, 1);
   return true; };
