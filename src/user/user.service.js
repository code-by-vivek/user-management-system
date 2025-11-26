import { User } from "../user/user.model.js";

export const createUserService = async (data) => {
  return await User.create(data);
};

export const findUserByEmailService = async (email) => {
  return await User.findOne({ email, isDeleted: false });
};

export const findUserByPhoneService = async (phone) => {
  return await User.findOne({ phone, isDeleted: false });
};

export const getUsersService = async (page = 1, search = "") => {
  const limit = 10;
  const skip = (page - 1) * limit;

  const baseFilter = { isDeleted: false };

  const searchFilter = search
    ? {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const finalFilter = { ...baseFilter, ...searchFilter };

  const totalUsers = await User.countDocuments(finalFilter);

  const users = await User.find(finalFilter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  return {
    totalUsers,
    totalPages: Math.ceil(totalUsers / limit),
    users,
  };
};


export const getSingleUserService = async (id) => {
  return await User.findOne({ _id: id, isDeleted: false });
};

export const updateUserService = async (id, data) => {
  return await User.findOneAndUpdate({ _id: id, isDeleted: false }, data, {
    new: true,
  });
};

export const deleteUserService = async (id) => {
  return await User.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
};
