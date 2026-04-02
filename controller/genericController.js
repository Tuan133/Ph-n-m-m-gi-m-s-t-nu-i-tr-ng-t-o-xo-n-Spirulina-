import mongoose from 'mongoose';

const create = (model) => (req, res) => {
    console.log("from model: " + model.modelName);
    
    const item = new model({
        _id: new mongoose.Types.ObjectId(),
        ...req.body
    });

    return item
        .save()
        .then((result) => res.status(201).json({ success: true, result }))
        .catch((error) => res.status(500).json({ success: false, error }));
};

const getAll = (model) => (req, res) => {
    return model.find()
        .then((results) => res.status(200).json({ success: true, results }))
        .catch((error) => res.status(500).json({ success: false, error }));
};

const get = (model) => (req, res) => {
    const id = req.params.id;

    return model.findById(id)
        .then((result) => (result ? res.status(200).json({ success: true, result }) 
                                  : res.status(404).json({ success: false, message: 'Not found' })))
        .catch((error) => res.status(500).json({ success: false, error }));
};

const update = (model) => (req, res) => {
    const id = req.params.id;

    return model
        .findById(id) 
        .then((result) => {
            if (result) {
                result.set(req.body);
                return result
                    .save()
                    .then((result) => res.status(200).json({ success: true, result }))
                    .catch((error) => res.status(500).json({ success: false, error }));
            } else {
                return res.status(404).json({ success: false, message: 'Not found' });
            }
        })
        .catch((error) => res.status(500).json({ success: false, error }));
};

const delet = (model) => (req, res) => {
    const id = req.params.id;

    return model.findByIdAndDelete(id)
        .then((result) => (result ? res.status(200).json({ success: true, result, message: 'Deleted' }) 
                                  : res.status(404).json({ success: false, message: 'Not found' })))
        .catch((error) => res.status(500).json({ success: false, error }));
};

export default { create, getAll, get, update, delet };