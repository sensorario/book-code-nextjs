import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import path from 'node:path'

const width = 1600
const height = 900

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buffer) {
  let c = 0xffffffff
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(typeAndData))
  return Buffer.concat([length, typeAndData, crc])
}

const header = Buffer.alloc(13)
header.writeUInt32BE(width, 0)
header.writeUInt32BE(height, 4)
header[8] = 8
header[9] = 2

const rows = []
for (let y = 0; y < height; y++) {
  const row = Buffer.alloc(1 + width * 3)
  const horizon = y / height
  for (let x = 0; x < width; x++) {
    const offset = 1 + x * 3
    row[offset] = Math.round(120 + 80 * horizon)
    row[offset + 1] = Math.round(170 + 40 * (1 - horizon))
    row[offset + 2] = Math.round(230 - 120 * horizon)
  }
  rows.push(row)
}

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', header),
  chunk('IDAT', deflateSync(Buffer.concat(rows))),
  chunk('IEND', Buffer.alloc(0)),
])

const output = process.argv[2] ?? path.join(process.cwd(), 'public', 'landscape.png')
writeFileSync(output, png)
console.log(`scritto ${output}`)
