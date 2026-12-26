---
name: play-review
description: FindSuite의 기획·구현·혼합 에픽을 여섯 관점으로 독립 검토하고 반증, 재검토, 승인된 문서 보완 또는 수정 이슈 등록까지 진행한다. 에픽 감사와 재검토에 사용한다. 일반 PR 코드 리뷰, 직접 구현, 일괄 실행, 스킬 편집은 제외한다.
---

# FindSuite 에픽 검토

`/play-review`의 요청은 아래 인수다.

$ARGUMENTS

[프로젝트 실행 지침](../../../.agents/skills/play-review/SKILL.md)과 [공통 작업 기준](../../../.agents/skills/findsuite.md)을 읽고 적용한다. 세부 참조는 프로젝트 실행 지침 파일의 위치를 기준으로 읽는다. `$play-*` 호출은 Claude Code의 같은 이름의 슬래시 명령으로 해석한다.

검토와 반증에는 독립적인 읽기 전용 작업자를 사용한다. 승인 전에는 검토 기록 외의 문서나 이슈를 수정하지 않는다.
