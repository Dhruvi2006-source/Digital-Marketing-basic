const Project = require('../models/Project.js');
const Experience = require('../models/Experience.js');
const Education = require('../models/Education.js');
const Service = require('../models/Service.js');
const Skill = require('../models/Skill.js');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// @desc    Add a new project
// @route   POST /api/projects
// @access  Public (or Admin if token provided)
const addProject = async (req, res) => {
  try {
    const { title, description, problem, solution, technologies, liveLink, repoLink } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Please provide a title' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please provide a project thumbnail' });
    }

    // Upload to Cloudinary using upload_stream
    const uploadToCloudinary = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'portfolio' },
          (error, result) => {
            if (result) {
              resolve(result);
            } else {
              reject(error);
            }
          }
        );
        stream.end(req.file.buffer);
      });
    };

    const cloudinaryResult = await uploadToCloudinary();

    // Parse technologies if it's a comma-separated string
    const techArray = typeof technologies === 'string' 
      ? technologies.split(',').map(tech => tech.trim()).filter(Boolean)
      : technologies;

    const newProject = await Project.create({
      title,
      problem: problem || '',
      solution: solution || '',
      description: description || '',
      imageUrl: cloudinaryResult.secure_url,
      technologies: techArray || [],
      liveLink: liveLink || '',
      repoLink: repoLink || '',
    });

    res.status(201).json({ success: true, message: 'Project added successfully!', data: newProject });
  } catch (error) {
    console.error('Error adding project:', error);
    res.status(500).json({ success: false, message: 'Server Error adding project' });
  }
};

// @desc    Update an existing project
// @route   PUT /api/projects/:id
// @access  Public (or Admin if token provided)
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, problem, solution, technologies, liveLink, repoLink } = req.body;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    let imageUrl = project.imageUrl;

    // If there's a new file, upload to Cloudinary
    if (req.file) {
      const uploadToCloudinary = () => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'portfolio' },
            (error, result) => {
              if (result) {
                resolve(result);
              } else {
                reject(error);
              }
            }
          );
          stream.end(req.file.buffer);
        });
      };

      const cloudinaryResult = await uploadToCloudinary();
      imageUrl = cloudinaryResult.secure_url;
    }

    // Parse technologies if it's a comma-separated string
    const techArray = typeof technologies === 'string' 
      ? technologies.split(',').map(tech => tech.trim()).filter(Boolean)
      : technologies;

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      {
        title: title || project.title,
        problem: problem !== undefined ? problem : project.problem,
        solution: solution !== undefined ? solution : project.solution,
        description: description !== undefined ? description : project.description,
        imageUrl,
        technologies: techArray || project.technologies,
        liveLink: liveLink !== undefined ? liveLink : project.liveLink,
        repoLink: repoLink !== undefined ? repoLink : project.repoLink,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Project updated successfully!', data: updatedProject });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ success: false, message: 'Server Error updating project' });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Public (or Admin if token provided)
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    await project.deleteOne();

    res.status(200).json({ success: true, message: 'Project removed successfully!' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting project' });
  }
};

// @desc    Add a new experience
// @route   POST /api/experiences
// @access  Public (or Admin if token provided)
const addExperience = async (req, res) => {
  try {
    const { role, company, duration, description } = req.body;

    if (!role || !company || !duration || !description) {
      return res.status(400).json({ success: false, message: 'Please provide all experience fields' });
    }

    const newExperience = await Experience.create({
      role,
      company,
      duration,
      description,
    });

    res.status(201).json({ success: true, message: 'Experience added successfully!', data: newExperience });
  } catch (error) {
    console.error('Error adding experience:', error);
    res.status(500).json({ success: false, message: 'Server Error adding experience' });
  }
};

// @desc    Update an existing experience
// @route   PUT /api/experiences/:id
// @access  Public (or Admin if token provided)
const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;
    const { role, company, duration, description } = req.body;

    const experience = await Experience.findById(id);

    if (!experience) {
      return res.status(404).json({ success: false, message: 'Experience not found' });
    }

    const updatedExperience = await Experience.findByIdAndUpdate(
      id,
      {
        role: role || experience.role,
        company: company || experience.company,
        duration: duration || experience.duration,
        description: description || experience.description,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Experience updated successfully!', data: updatedExperience });
  } catch (error) {
    console.error('Error updating experience:', error);
    res.status(500).json({ success: false, message: 'Server Error updating experience' });
  }
};

// @desc    Delete an experience
// @route   DELETE /api/experiences/:id
// @access  Public (or Admin if token provided)
const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findById(id);

    if (!experience) {
      return res.status(404).json({ success: false, message: 'Experience not found' });
    }

    await experience.deleteOne();

    res.status(200).json({ success: true, message: 'Experience removed successfully!' });
  } catch (error) {
    console.error('Error deleting experience:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting experience' });
  }
};

// @desc    Add new education
// @route   POST /api/education
// @access  Public (or Admin if token provided)
const addEducation = async (req, res) => {
  try {
    const { degree, institution, duration, description } = req.body;

    if (!degree || !institution || !duration || !description) {
      return res.status(400).json({ success: false, message: 'Please provide all education fields' });
    }

    const newEducation = await Education.create({
      degree,
      institution,
      duration,
      description,
    });

    res.status(201).json({ success: true, message: 'Education added successfully!', data: newEducation });
  } catch (error) {
    console.error('Error adding education:', error);
    res.status(500).json({ success: false, message: 'Server Error adding education' });
  }
};

// @desc    Update existing education
// @route   PUT /api/education/:id
// @access  Public (or Admin if token provided)
const updateEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const { degree, institution, duration, description } = req.body;

    const education = await Education.findById(id);

    if (!education) {
      return res.status(404).json({ success: false, message: 'Education not found' });
    }

    const updatedEducation = await Education.findByIdAndUpdate(
      id,
      {
        degree: degree || education.degree,
        institution: institution || education.institution,
        duration: duration || education.duration,
        description: description || education.description,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Education updated successfully!', data: updatedEducation });
  } catch (error) {
    console.error('Error updating education:', error);
    res.status(500).json({ success: false, message: 'Server Error updating education' });
  }
};

// @desc    Delete education
// @route   DELETE /api/education/:id
// @access  Public (or Admin if token provided)
const deleteEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const education = await Education.findById(id);

    if (!education) {
      return res.status(404).json({ success: false, message: 'Education not found' });
    }

    await education.deleteOne();

    res.status(200).json({ success: true, message: 'Education removed successfully!' });
  } catch (error) {
    console.error('Error deleting education:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting education' });
  }
};

// @desc    Add new service
// @route   POST /api/services
// @access  Public (or Admin if token provided)
const addService = async (req, res) => {
  try {
    const { title, features, order } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Please provide service title' });
    }

    let featuresArray = [];
    if (features) {
       featuresArray = Array.isArray(features) ? features : features.split('\n').filter(f => f.trim() !== '');
    }

    const newService = await Service.create({ title, features: featuresArray, order: order ? Number(order) : 0 });

    res.status(201).json({ success: true, message: 'Service added successfully!', data: newService });
  } catch (error) {
    console.error('Error adding service:', error);
    res.status(500).json({ success: false, message: 'Server Error adding service' });
  }
};

// @desc    Update existing service
// @route   PUT /api/services/:id
// @access  Public (or Admin if token provided)
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, features, order } = req.body;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    let featuresArray = service.features;
    if (features !== undefined) {
       featuresArray = Array.isArray(features) ? features : features.split('\n').filter(f => f.trim() !== '');
    }

    const updatedService = await Service.findByIdAndUpdate(
      id,
      { title: title || service.title, features: featuresArray, order: order !== undefined ? Number(order) : service.order },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Service updated successfully!', data: updatedService });
  } catch (error) {
    console.error('Error updating service:', error);
    res.status(500).json({ success: false, message: 'Server Error updating service' });
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Public (or Admin if token provided)
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    await service.deleteOne();

    res.status(200).json({ success: true, message: 'Service removed successfully!' });
  } catch (error) {
    console.error('Error deleting service:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting service' });
  }
};

// @desc    Add new skill
// @route   POST /api/skills
// @access  Public (or Admin if token provided)
const addSkill = async (req, res) => {
  try {
    const { name, category, icon } = req.body;

    if (!name || !category) {
      return res.status(400).json({ success: false, message: 'Please provide skill name and category' });
    }

    const newSkill = await Skill.create({ name, category, icon });

    res.status(201).json({ success: true, message: 'Skill added successfully!', data: newSkill });
  } catch (error) {
    console.error('Error adding skill:', error);
    res.status(500).json({ success: false, message: 'Server Error adding skill' });
  }
};

// @desc    Update existing skill
// @route   PUT /api/skills/:id
// @access  Public (or Admin if token provided)
const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, icon } = req.body;

    const skill = await Skill.findById(id);

    if (!skill) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }

    const updatedSkill = await Skill.findByIdAndUpdate(
      id,
      {
        name: name || skill.name,
        category: category || skill.category,
        icon: icon !== undefined ? icon : skill.icon,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Skill updated successfully!', data: updatedSkill });
  } catch (error) {
    console.error('Error updating skill:', error);
    res.status(500).json({ success: false, message: 'Server Error updating skill' });
  }
};

// @desc    Delete skill
// @route   DELETE /api/skills/:id
// @access  Public (or Admin if token provided)
const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findById(id);

    if (!skill) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }

    await skill.deleteOne();

    res.status(200).json({ success: true, message: 'Skill removed successfully!' });
  } catch (error) {
    console.error('Error deleting skill:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting skill' });
  }
};

module.exports = {
  addProject,
  updateProject,
  deleteProject,
  addExperience,
  updateExperience,
  deleteExperience,
  addEducation,
  updateEducation,
  deleteEducation,
  addService,
  updateService,
  deleteService,
  addSkill,
  updateSkill,
  deleteSkill
};
