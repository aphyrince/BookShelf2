import 'server-only';
import mongoose from 'mongoose';
import parseEnv from '../lib/parseEnv';
import { requiredString } from '../schemas/common.schema';

const uri = parseEnv(requiredString('MONGODB_URI가 설정되지 않았습니다.'), process.env.MONGODB_URI);

// 있으면 MONGODB_URI에 적힌 DB 이름보다 우선합니다. 둘 다 없으면 MongoDB 기본값인 test에 연결됩니다.
const dbName = process.env.DB_NAME || undefined;

interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

declare global {
    var mongooseCache: MongooseCache | undefined;
}

const cached = (globalThis.mongooseCache ??= {
    conn: null,
    promise: null,
});

const connectDB = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(uri, {
            dbName,
            bufferCommands: false,
        });
    }

    try {
        // await mongoose.connect(uri);
        cached.conn = await cached.promise;
    } catch (error) {
        cached.promise = null;
        console.error('MongoDB Connection Error:', error);
        throw error;
    }
};

export default connectDB;
