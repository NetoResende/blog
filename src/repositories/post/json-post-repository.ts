import { postModel } from "@/models/post/post-model";
import { PostRepository } from "./post-repository";
import { resolve } from "path";

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_TACH = resolve(ROOT_DIR, 'src', 'db', 'seed', 'posts.json')

export class JsonPostRepository implements PostRepository{
  private async readFromDisk(){}
  async findAll(): Promise<postModel[]> {}
}

export const postRepository = new JsonPostRepository();

console.log(JSON_POSTS_FILE_TACH)
