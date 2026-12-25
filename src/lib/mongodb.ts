import { MongoClient } from "mongodb";

// 개발 서버의 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: Promise<MongoClient>;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결을 재사용하지 않고 다음 요청에서 다시 시도합니다.
        globalForMongo._mongoClient = undefined;
        throw error;
      });
  }
  return globalForMongo._mongoClient;
}
