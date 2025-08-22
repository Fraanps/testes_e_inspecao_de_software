import { RequestHandler } from "express";
import UserService from "./service";
import { BadRequest, NotFound } from "../utils/errors";

export default class UserController {
  private _service: UserService;

  constructor(service = new UserService()) {
    this._service = service;
  }

  public getAll: RequestHandler = async (_req, res, next) => {
    try {
      const users = await this._service.getAll();
      return res.status(200).json(users);
    } catch (error) {
      return next(error);
    }
  };

  public getById: RequestHandler = async (req, res, next) => {

    if (!req.params.id) {
    return next(new BadRequest("id is required"));
    }
    
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return next(new BadRequest("Invalid id"));
    }

    try {
      const user = await this._service.getById(id);

      if (!user) {
        return next(new NotFound("User not found"));
      }

      return res.status(200).json(user);
    } catch (error) {
      return next(error);
    }
  };

  public create: RequestHandler = async (req, res, next) => {
    try {
      const created = await this._service.create(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  };

  public update: RequestHandler = async (req, res, next) => {
    if (!req.params.id) {
    return next(new BadRequest("id is required"));
    }

    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return next(new BadRequest("Invalid id"));
    }

    try {
      const updated = await this._service.update(id, req.body);

      if (!updated) {
        return next(new NotFound("User not found"));
      }

      return res.status(200).json(updated);
    } catch (error) {
      return next(error);
    }
  };

  public delete: RequestHandler = async (req, res, next) => {
    if (!req.params.id) {
    return next(new BadRequest("id is required"));
    }

    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return next(new BadRequest("Invalid id"));
    }

    try {
      const deleted = await this._service.delete(id);

      if (!deleted) {
        return next(new NotFound("User not found"));
      }

      return res.status(204).end();
    } catch (error) {
      return next(error);
    }
  };
}
