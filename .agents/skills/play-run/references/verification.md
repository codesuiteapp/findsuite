# 확장 검증 절차

## 이슈 단위

1. 작업 트리별로 `package.json`의 scripts·engines, `webpack.config.js`, `tsconfig.json`, `.vscode-test.mjs`, 설치된 Node·npm·외부 도구 버전을 확인한다. 의존성이 없다면 현재 잠금 파일과 저장소 관행을 따른다. 현재 `package-lock.json`은 무시되므로 추적된 잠금 파일 없이 `npm ci`를 전제하지 않는다. 설치가 필요하면 해당 작업 트리에서 `npm install`을 사용하고 의도하지 않은 변경을 검사한다.
2. 문서만 바뀌면 차이와 참조를 검사한다. 코드 변경은 `npm test`의 pretest에서 webpack 개발 번들(`npm run compile` → `dist/extension.js`), 테스트 컴파일(`npm run test-compile`), `npm run lint`를 차례로 확인한다. `webpack.config.js`에서 쓰는 `terser-webpack-plugin`은 개발 의존성이다. 설치 문제가 있으면 `npm ls terser-webpack-plugin --depth=0`을 확인한다. 추가 타입 검사는 `npm run compile2 -- --noEmit`을 사용해 dist의 번들을 보존한다.
3. `tsconfig.test.json`은 `src/test/**/*.test.ts`를 컴파일한다. `.vscode-test.mjs`는 `out/test/**/*.test.js`를 수집한다. `npm test`로 VS Code 테스트 호스트에서 실행하고 실제 수집 수와 결과를 확인한다. 목록만 보려면 테스트 컴파일 후 `npm test -- --list-configuration`을 사용한다. 목록 확인, 테스트 0건, 다운로드 오류, pretest 중단을 테스트 통과로 세지 않는다. 변경된 동작의 정상·실패·취소를 입증할 수 있는지 별도로 판단한다.
4. 실행 명령, 대상 SHA와 미커밋 차이, OS·도구 버전, 종료 코드, 실제 실행 건수·결과를 남긴다. 출력 필터로 원래 실패를 가리지 않는다. 실패는 같은 의존성·환경의 시작 SHA에서 해당 검사만 비교한다. 기존 실패와 새 실패를 분리하고 기준 비교가 없으면 원인 미확인으로 둔다.

## 검증할 시나리오

관련 행을 선택해 입력, 조작, 기대값, 실제 결과를 기록한다. 합성 파일과 격리된 VS Code 프로필을 쓴다.

| 변경 | 최소 확인 예시 |
| --- | --- |
| 명령·설정 | 매니페스트와 활성화 후 명령 ID, 메뉴와 단축키 조건, 기본·한국어 리소스, 설정 변경 전후와 기존 사용자 값 |
| rg·fd | 공백·한글 파일, 여러 루트, 일반 문자열과 정규식, 결과 없음, 도구 부재, 대량 결과, 선택한 경로만 후속 검색하는지 |
| Quick Pick | 미리보기와 줄·열 강조, 다중 선택, Esc 직후 다시 열기, 늦은 응답이 다음 검색에 섞이지 않는지 |
| Everything | Windows에서 합성 응답과 미연결 복구, 허용된 실제 서버 확인은 별도 기록, 다른 OS에서 등록·노출 확인 |
| 저장과 탐색 | 임시 즐겨찾기 저장·재시작, 세션 이력, 비교 대상 순서, Problems 이동 경계 중 해당 동작 |

## 최종 검증

- 최신 통합 후보에서 전체 diff, compile·lint와 중복을 뺀 관련 테스트를 확인한다. 변경 입력이 같은 검사만 SHA와 사유를 남겨 재사용한다. 새 실패나 필수 수용 근거 누락은 해결 전 병합하지 않는다.
- 번들·매니페스트·바이너리·배포 파일 변경은 `npm run vscode:prepublish`와 설치된 `vsce ls`로 실제 포함 목록을 확인한다. vsce가 prepublish를 실행하면 그 결과를 재사용한다. 진입점, 필요한 리소스와 플랫폼별 도구, 불필요한 개발 파일을 확인한다. VSIX가 필요하면 `vsce package`로 로컬 생성한다. 게시하지 않는다.
- 실제 호스트 검증은 `.vscode/launch.json`의 **Run Extension**으로 최종 후보에서 모아 수행한다. 호스트 확인이 이슈의 필수 수용 조건이면 그 시점에도 수행한다. 명령 팔레트에서 바뀐 경로를 실행하고 VS Code 버전·OS·바이너리·결과를 적는다. **Extension Tests**의 작업명과 출력 경로는 실제 scripts와 대조한 뒤 사용한다. 실행하지 못한 OS와 실서비스는 별도 미확인으로 남긴다.
