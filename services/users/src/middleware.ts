import { sign, verify } from "jsonwebtoken";

const signToken = (userId: string) => {
    return sign({ userId }, process.env.JWT_SECRET!, {
        expiresIn: "7d",
    });
}

const verifyToken = (token: string) => {
    return verify(token, process.env.JWT_SECRET!);
}

export { signToken, verifyToken };