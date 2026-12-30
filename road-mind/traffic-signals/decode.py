"""Road Mind · YRH1 to CSV · python3 decode.py isiklar.bin > signals.csv
Traffic signal data © OpenStreetMap contributors, ODbL 1.0.
https://www.openstreetmap.org/copyright
https://opendatacommons.org/licenses/odbl/1-0/
This decoder is provided under the MIT-0 license (https://opensource.org/license/mit-0).
"""
import struct
import sys
from pathlib import Path

def records(raw):
    magic, cells, count = struct.unpack_from('<4sII', raw)
    start = 12 + 8*(cells+1)
    if magic != b'YRH1' or len(raw) != start+4*count:
        raise ValueError('Invalid header')
    index = list(struct.iter_unpack('<II', raw[12:start]))
    if index[0][1] or index[-1] != (0xffffffff,count):
        raise ValueError('Invalid index')
    for (cell, first), (next_cell, stop) in zip(index, index[1:]):
        if not 0 <= first <= stop <= count or not cell < next_cell or cell >= 1800*3600:
            raise ValueError('Invalid cell')
        lat, lon = divmod(cell, 3600)
        for i in range(first,stop):
            a,b = struct.unpack_from('<HH', raw, start+4*i)
            yield (lat-900+a/65536)/10, (lon-1800+b/65536)/10

if __name__ == '__main__':
    data=Path(sys.argv[1] if len(sys.argv)>1 else 'isiklar.bin').read_bytes()
    print('latitude,longitude')
    for lat,lon in records(data):
        print(f'{lat:.9f},{lon:.9f}')
