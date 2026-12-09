const Document = require('./Document.json');
const ExperienceAssociation = require('./ExperienceAssociation.json');
const Project = require('./Project.json');
const Task = require('./Task.json');
const TaskStatus = require('./TaskStatus.json');
module.exports = { ...Document, Document, ...ExperienceAssociation, ExperienceAssociation, ...Project, Project, ...Task, Task, ...TaskStatus, TaskStatus };
