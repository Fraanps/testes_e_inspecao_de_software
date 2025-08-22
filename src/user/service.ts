import { IUserCreateRequest, IUserUpdateRequest } from "../interfaces";
import { Conflict, NotFound } from "../utils/errors";
import UserRepository from "./repositoy";

export default class UserService{
    private _repository: UserRepository;

    constructor(repository = new UserRepository()){
        this._repository = repository;
    }

    public async getAll(){
        return this._repository.getAll();
    }

    public async getById(id:number){
        const user = await this._repository.getById(id);

        if (!user) throw new NotFound('user not found');

        return user;
    }

    public async create(newUser: IUserCreateRequest){
        const userExists = await this._repository.getByEmail(newUser.email);

        if (userExists) throw new Conflict('user already exixts');

        return this._repository.create(newUser);
    }

    public async update(id: number, payload: IUserUpdateRequest){
        const user = await this._repository.getById(id);

        if (!user) throw new NotFound(' user not found');

        return this._repository.update(id, payload);
    }

    public async delete(id: number){
        const user = await this._repository.getById(id);

        if (!user) throw new NotFound(' user not found');

        return this._repository.delete(id);


    }
}