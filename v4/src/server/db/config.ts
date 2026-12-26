import 'server-only';
import mongoose from 'mongoose';
import parseEnv from '../lib/parseEnv';
import { requiredString } from '../schemas/common.schema';

const uri = parseEnv(requiredString('MONGODB_URI가 설정되지 않았습니다.'), process.env.MONGODB_URI);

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
