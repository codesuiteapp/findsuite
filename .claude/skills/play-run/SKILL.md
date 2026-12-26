---
name: play-run
description: FindSuite의 승인된 GitHub 에픽 또는 이슈 목록·범위를 의존 순서에 따라 격리된 작업 트리에서 구현하고 이슈별 PR 검증과 기능 통합을 관리한다. 일괄 실행과 재개에 사용한다. 일반 단일 수정, 기획, 에픽 검토, 단독 PR 병합과 스킬 편집은 제외한다.
---

# FindSuite 이슈 실행

`/play-run`의 요청은 아래 인수다.

$ARGUMENTS

[프로젝트 실행 지침](../../../.agents/skills/play-run/SKILL.md)과 [공통 작업 기준](../../../.agents/skills/findsuite.md)을 읽고 적용한다. 세부 참조는 프로젝트 실행 지침 파일의 위치를 기준으로 읽는다. `$play-*` 호출은 Claude Code의 같은 이름의 슬래시 명령으로 해석한다.

승인된 이슈만 대상으로 한다. Claude Code에서는 격리된 worktree 작업자를 사용하고 새 통합 브랜치에는 `feature/cld-<기능명>`을 쓴다. 기존 통합 브랜치가 있으면 소유권을 확인하고 이어간다.
