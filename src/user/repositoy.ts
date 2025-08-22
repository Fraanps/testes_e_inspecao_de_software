import { PrismaClient, user } from "@prisma/client";
import { IUserCreateRequest, IUserUpdateRequest } from "../interfaces";

export default class UserRepository {
    private _prisma: PrismaClient;

    constructor(prisma = new PrismaClient()){
        this._prisma = prisma;
    }

    public async getAll(): Promise<user[]> {
        return this._prisma.user.findMany();
    }

    public async getById(id: number): Promise<user | null> {
        return this._prisma.user.findUnique({where: { id } });
    }

    public async getByEmail(email: string): Promise<user | null> {
        return this._prisma.user.findUnique({where: { email } });
    }

    public async create(newUser: IUserCreateRequest): Promise< user > {
        return this._prisma.user.create({data: newUser});
    }

    public async update(id: number, payload: IUserUpdateRequest): Promise<user> {
        return this._prisma.user.update({where: {id}, data: payload});
    }

    public async delete(id: number): Promise<user>{
        return this._prisma.user.delete({where: { id } })

    }

}





