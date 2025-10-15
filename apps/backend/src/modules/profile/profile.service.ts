import { store } from '../../store/memory';

export const profileService = {
  getProfile: (userId: string) => {
    const user = store.getById(userId);
    if (!user) return null;
    return { id: user.id, name: user.name, email: user.email };
  },
  updateProfile: (userId: string, data: { name: string; email: string }) => {
    // persist user changes via store
    const updated = store.updateUserById(userId, { name: data.name, email: data.email });
    if (!updated) return null;
    return { id: updated.id, name: updated.name, email: updated.email };
  },
};

export default profileService;
