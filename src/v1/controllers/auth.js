import { createUser } from "../../db/user.js";
import { signToken } from "../../utils/auth.js";

const AuthController = {
  async login(req, res) {
    const { name } = req.body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({ error: "Name is required" });
    }
    const user = await createUser(name);
    const accessToken = signToken({ userId: user._id.toString() });

    res.json({ accessToken });
  },
};

export default AuthController;
