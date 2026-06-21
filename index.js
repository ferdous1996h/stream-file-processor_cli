import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createGzip, createGunzip } from 'node:zlib';

const inputs = process.argv.slice(2);
console.log(inputs);
console.log(path.extname(inputs.at(0)));


if (inputs.at(1) === '--compress' && path.extname(inputs.at(0))) {
  console.log('Hi');
  try {
    await pipeline(
      createReadStream(inputs.at(0)),
      createGzip(),
      createWriteStream(`${inputs.at(0)}.gz`)
    );
  } catch (err) {
    console.log(err);
  }
} else if (
  inputs.at(1) === '--decompress' &&
  path.extname(inputs.at(0)) === '.gz'
) {
  try {
    await pipeline(
      createReadStream(inputs.at(0)),
      createGunzip(),
      createWriteStream(inputs.at(0).split('.gz').at(0))
    );
  } catch (err) {
    console.log(err);
  }
}
