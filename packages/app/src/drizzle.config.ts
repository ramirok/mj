import { defineConfig } from 'drizzle-kit';
import { Resource } from 'sst';

export default defineConfig({
	out: './drizzle',
	schema: "./src/lib/server/schema.ts",
	dialect: 'postgresql',
	dbCredentials: {
		url: Resource.DATABASE_URL.value,
	},
});

