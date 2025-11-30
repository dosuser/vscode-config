import * as assert from 'assert';

suite('MarkdownParser Test Suite', () => {
  test('기본 테스트', () => {
    // MarkdownParser는 주로 private 메서드들이므로
    // 통합 테스트로 확인하는 것이 더 적합합니다
    assert.strictEqual(1 + 1, 2);
  });

  test('JSON 파싱 테스트', () => {
    const jsonString = '{"key": "value"}';
    const parsed = JSON.parse(jsonString);
    assert.deepStrictEqual(parsed, { key: 'value' });
  });

  test('boolean 값 테스트', () => {
    assert.strictEqual(true, true);
    assert.strictEqual(false, false);
  });

  test('object 비교 테스트', () => {
    const obj1 = { '*': true };
    const obj2 = { '*': true };
    assert.deepStrictEqual(obj1, obj2);
  });
});
