import { strict as assert } from 'node:assert';
import { formatBytes, quotePath } from '../../utils/converter';

suite('검색 결과 표시와 경로 변환', () => {
    test('빈 파일과 단위가 바뀌는 크기를 구분한다', () => {
        assert.equal(formatBytes(0), '0 Bytes');
        assert.equal(formatBytes(1023), '1023 Bytes');
        assert.equal(formatBytes(1024), '1 KB');
        assert.equal(formatBytes(1536), '1.5 KB');
    });

    test('공백과 한글이 있는 여러 경로를 각각 따옴표로 감싼다', () => {
        const paths = ['첫 번째/문서.txt', '두 번째/파일.txt'];
        const expected = process.platform === 'win32'
            ? '"첫 번째/문서.txt" "두 번째/파일.txt"'
            : "'첫 번째/문서.txt' '두 번째/파일.txt'";
        assert.equal(quotePath(paths), expected);
    });
});
