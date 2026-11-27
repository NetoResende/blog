import { postModel } from "@/models/post/post-model"

export interface PostRepository {
  async findAll(): Promise<postModel[]>{};
}
