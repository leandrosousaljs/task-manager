import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'O titulo é obrigatório'],
      trim: true,
      minlength: [3, 'O titulo deve ter pelo menos 3 caracteres'],
      maxlength: [100, 'O titulo deve ter no máximo 100 caracteres'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'A descrição deve ter no máximo 500 caracteres'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, 'O ID do usuário é obrigatório']
    },
  },
  {
    timestamps: true,
  },
);

const Task = mongoose.models.Task || mongoose.model('Task', taskSchema);

export default Task;
