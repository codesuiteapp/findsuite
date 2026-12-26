# Project Analysis for AI Agents

## 채팅 제목

FindSuite 채팅의 첫 턴에서 주 작업을 파악하는 즉시 역할과 구체적인 주제를 정해 실제 채팅 제목에 적용한다. 별도 제목 요청 없이 이 규칙을 적용한다. 이어받은 채팅에 자동 제목이 남아 있거나 사용자가 작업 역할을 바꾸면 다시 적용한다. 사용자가 직접 정한 제목은 변경 요청이 있을 때만 바꾼다.

| 접두사 | 적용할 작업 | 예시 |
| --- | --- | --- |
| `[기획]` | 브레인스토밍, 기능 정의, 시안, 명세, 구현 계획 | `[기획] 검색 옵션 재사용` |
| `[관리]` | 승인된 에픽의 배정, 진행, 검증과 통합 조율 | `[관리] #120 검색 옵션 개선` |
| `[작업]` | 에픽에서 배정받은 개별 이슈 구현과 검증 | `[작업] #120 · #124 검색 옵션 복원` |
| `[검토]` | 에픽, 명세, 설계, 코드 또는 PR의 독립 검토 | `[검토] #126 검색 옵션 동작` |
| `[기능]` | 단독 새 기능 구현 | `[기능] 즐겨찾기 그룹 검색` |
| `[수정]` | 정상 동작하는 기존 기능의 개선이나 동작 변경 | `[수정] 검색 결과 정렬 개선` |
| `[버그]` | 기대 동작과 다른 기존 결함 재현·수정 | `[버그] fd 옵션 복원 시 검색 실패` |
| `[시험]` | 테스트 추가, 테스트 실패 원인 수정, 검증 환경 점검 | `[시험] 다중 루트 검색 회귀` |
| `[문서]` | README, 안내서, 사용 예제 등 문서 자체가 산출물인 작업 | `[문서] Everything 연결 안내` |
| `[정비]` | 스킬, 개발 도구, 빌드·패키징 설정, 저장소 관리 | `[정비] 스킬과 채팅 제목 규칙` |
| `[조사]` | 질문 답변, 측정, 원인 파악과 현황 확인 | `[조사] 대규모 검색 응답 시간` |

- 주된 목표로 역할 하나를 고른다. 결함의 수정 계획만 작성하면 `[기획]`, 이미 작성된 계획을 평가하면 `[검토]`, 결함 자체를 고치는 작업은 `[버그]`다. 에픽에서 배정받은 결함 수정에는 `[작업]`을 쓴다. PR 게시와 병합이 작업에 포함돼도 주 역할을 유지한다.
- 제목은 `[역할] #번호 짧은 한국어 주제`로 쓴다. 에픽 관리·검토는 실제 에픽 번호를, 에픽 작업은 에픽과 작업 이슈 번호를 쓴다. 단독 작업에는 연결된 실제 이슈나 검토 대상 PR 번호가 있을 때 넣는다. 번호가 발급되면 같은 제목에 추가한다. 예시의 번호, 진행률, 브랜치 이름, 원문 프롬프트를 그대로 넣지 않는다.
- Codex에서는 현재 채팅에 `mcp__codex_app__set_thread_title`을 호출한다. 현재 채팅은 `title`만 전달하고, 사용자가 다른 채팅을 지정한 경우에만 확인한 `threadId`를 전달한다. Claude Code에서는 제공되는 세션 제목 도구를 찾아 현재 세션에 호출한다. `set_session_title`을 쓸 수 있으면 `session_id: "self"`를 전달한다.
- 변경 응답이나 조회 결과에서 실제 제목이 맞는지 확인한다. 제목 도구를 쓸 수 없거나 적용에 실패하면 설정하려던 제목과 미적용 사유를 한 줄로 알리고 작업을 이어간다. 사용자가 여러 채팅의 제목 정리를 요청하면 지정한 프로젝트와 기간 안에서 실제 작업을 확인해 적용한다.

## Project Overview

**FindSuite** is a Visual Studio Code extension designed to enhance file and text search capabilities. It integrates powerful external search tools—**Ripgrep (rg)**, **Fd**, and **Everything** (Windows only)—directly into VS Code, allowing for faster and more flexible searching beyond the built-in capabilities.

## Tech Stack

- **Language**: TypeScript
- **Framework**: VS Code Extension API
- **External Tools**:
  - `ripgrep` (rg): For text search.
  - `fd`: For file search (Linux/Mac/Windows).
  - `Everything`: For instant file/folder search (Windows).

## Architecture

### Directory Structure

- `src/`: Source code root.
  - `commands/`: Command handlers registered in `package.json`.
    - `rg-cmd.ts`: Ripgrep related commands.
    - `fd-cmd.ts`: Fd related commands.
    - `everything-cmd.ts`: Everything related commands.
    - `favorite-cmd.ts`: Favorites management commands.
  - `svc/`: Service layer implementing core logic.
    - `ripgrep.ts`: Wrapper and logic for executing Ripgrep.
    - `fd.ts`: Wrapper and logic for executing Fd.
    - `everything.ts`: Client for communicating with Everything HTTP server.
    - `favorite-manager.ts`: Manages favorite files/paths.
  - `model/`: Data models and interfaces.
  - `ui/`: UI components (InputBox, QuickPick helpers).
  - `utils/`: Utility functions.
  - `config/`: Configuration access helpers.
- `package.json`: Extension manifest, defining commands, configuration, and keybindings.

### Key Concepts

- **Search Providers**: The extension abstracts different search tools (rg, fd, everything) as providers that return results to be displayed in VS Code (QuickPick or Output).
- **Favorites**: Users can bookmark frequently accessed files or directories.
- **History**: Keeps track of recent searches for quick reuse.
- **Integration**:
  - **Everything**: Requires an HTTP server running on the Everything instance.
  - **Fd/Ripgrep**: Executed as child processes.

## Configuration

The extension is highly configurable via `vscode.workspace.getConfiguration('findsuite')`. Key settings include:

- `findsuite.everything.host` / `port`: Connection details for Everything.
- `findsuite.fd.program.*`: Path to `fd` executable.
- `findsuite.rg.program.*`: Path to `rg` executable.
- `findsuite.rg.defaultOption`: Default arguments for Ripgrep.

## Development

- **Build**: `npm run compile` (uses `tsc`).
- **Watch**: `npm run watch`.
- **Package**: `vsce package`.

## Guidelines

- **Language**: All new code and comments should be in **Korean** (as per user preference for this project, though this file is in English for AI).
- **Code Style**: Follow standard TypeScript and VS Code extension guidelines.
