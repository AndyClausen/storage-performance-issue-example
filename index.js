import { Storage } from "@google-cloud/storage";

const storage = new Storage();

const bucket = storage.bucket("gcp-public-data-arco-era5");
console.time("getFiles");
const [files] = await bucket.getFiles({
	prefix: "ar/model-level-1h-0p25deg.zarr-v1/hybrid",
	fields: "items(name)",
});
console.timeEnd("getFiles");
console.log(`Found ${files.length} files`);
