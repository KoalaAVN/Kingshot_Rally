# Rally Lab battle beta 0.1

최신 업로드의 스탯 환산(`1 + val/100`), 세대 필터, 영웅 데이터와 기존 점수 계산은 유지했습니다. `rally/`의 **전투 시뮬레이션 β** 탭 또는 `rally/#beta`로 들어갑니다. 양쪽 병종 비율·보고서 스탯은 기존 탭과 공유합니다.

## 사용

1. 양쪽 병종 비율, 편성한 병종의 보고서 스탯 네 개, 총병력을 입력합니다. 보고서 스탯에 장비 수치를 다시 더하지 않습니다.
2. 각 병종의 티어와 양쪽 집결장 스킬, 상대 조이너를 지정합니다. 아군 후보는 기존 세대·인원 제한을 사용합니다. 조이너 스킬은 5레벨입니다.
3. 빠른 탐색은 전체 조합을 30회씩 실행하고 상위 12개를 새로운 표본으로 200/1,000/3,000회씩 재검증합니다. 이 경우 제외된 조합의 최적성을 검증하지 않습니다. 전체 비교는 모든 조합에 선택한 반복 횟수를 적용합니다.
4. 결과에서 조합을 눌러 상세 결과를 확인합니다. CSV에는 입력 조건, 모델 버전, 시드와 미결 횟수도 저장됩니다.

`예시 채우기`는 실제 계정 데이터가 아닌 동작 확인용 조건을 채웁니다. `상대를 아군과 동일하게`는 상대 병력·스탯·티어·집결장·피해 비중을 복사하며 상대 조이너는 유지합니다.

## 모델

공식 도움말의 턴별 동시 공격과 전열 우선 규칙을 따릅니다. 매 턴 두 군대의 손실을 함께 적용하며 넘친 피해를 다음 병종으로 넘기지 않습니다. 결과의 손실은 전투에서 탈락한 병력으로, 사망자·중상자 분류가 아닙니다.

손실량은 커뮤니티 참고 모델의 `ceil(sqrt(공격 병종 잔존 수 × 최초 작은 군대 총수) × 유효공격/상대유효방어 × 상성·스킬 / 100)`을 사용합니다. 유효공격은 기본 공격×공격 버프×파괴력 버프/10, 유효방어는 기본 체력×방어 버프×체력 버프/10입니다. 각 보고서 버프는 `1+p/100`입니다. 병종별 기본값은 커뮤니티 표에서 가져왔으며 공식 확정 데이터가 아닙니다. 피로도 감소는 적용하지 않습니다.

확률이 명시된 스킬은 턴마다 추첨합니다. 조이의 지속 피해(20%, 3턴), 마린/예거의 감소 효과(20%, 2턴), 예거의 증가 효과(20%, 3턴)는 지속·갱신을 가정합니다. 알카는 첫 턴부터 5턴 중 2턴, 스루드는 4턴째부터 2턴, 비비안/양은 4턴 주기, 아바는 2턴 주기로 해석했습니다. 이 타이밍은 기존 계산기의 설명을 사용한 베타 가정이며 게임 로그로 검증하지 않았습니다. 지속 피해의 대상 이동, 세부 발동 순서 등은 단순화되어 있습니다.

원본 데이터에서 이미 평균값으로 저장된 효과와 공포·일반/스킬 피해 비중은 여전히 평균으로 처리합니다. 같은 원정 스킬의 여러 효과는 같은 난수를 사용합니다. 기존 코드의 효과 분류와 중첩 가정도 그대로 물려받으므로 이를 공식 공식으로 해석하면 안 됩니다.

페트라 기본 모드는 최신 파일과 같은 `1 - 0.5^(생존 병종 수 × 페트라 수)`이며, 발동하면 피해 증가 50%를 한 번 적용합니다. 중복을 하나로 취급하는 대안도 선택할 수 있습니다. 살아 있는 병종 수는 매 턴 갱신합니다. 두 모드 모두 검증할 가정입니다.

기병 후열 공격 20%, 궁병 추가 공격 10%, 상성 10%는 수정 가능한 커뮤니티 가정입니다. 같은 병종 안의 혼합 티어, TG6 이상 프리셋, TG 특수 스킬, 별도 전용장비 스킬, 중간 지원군은 구현하지 않았습니다. T11은 기본값만 있으며 특히 검증이 필요합니다.

최대 턴에 이르면 미결로 남깁니다. 승률은 승리/모든 반복 횟수이며 무승부와 미결을 승리로 처리하지 않습니다. 순위의 동률은 평균 아군 잔존, 평균 상대 잔존으로 풉니다. 95% Wilson 구간은 개별 후보의 몬테카를로 표본 오차만 나타냅니다. 모델 오차나 여러 후보를 비교해서 생기는 선택 편향을 포함하지 않습니다. 첫 검증 전투를 시각화하며 좋은 결과를 골라서 보여주지 않습니다.

## 근거와 확인

- 공식 전투 흐름: https://centurygames.helpshift.com/hc/en/140-kingshot/faq/9125-combat-faq-1783436100/
- 커뮤니티 피해 모델: https://kingshotsim.com/damage-formula
- 커뮤니티 병종 기본값: https://kingshotsim.com/rally-and-troops
- 기존 코드의 스킬 모델: https://kingshotsim.com/skillmod

Node가 있으면 `node tests/beta.test.cjs`로 수치·동시 처리·확률·취소 회귀 검사를 실행할 수 있습니다. 이 검사는 구현 내부의 일관성을 확인하며 실제 게임과 일치한다는 뜻이 아닙니다.

## 배포

압축 안의 `index.html`, `tools.css`, `rally/`, `truegold/`가 사이트 루트에 오도록 기존 정적 호스팅에 업로드합니다. 별도 서버 API나 외부 계정이 필요하지 않습니다. 계산은 Web Worker에서 실행하며 지원하지 않는 환경에서는 페이지 내 분할 실행으로 전환합니다. 입력을 바꾸거나 중지 버튼을 누르면 현재 실행을 취소합니다.

## English

Experimental PvP Monte Carlo tab using the uploaded calculator's hero catalog. Report stats are shared with the original tab. Fast mode screens all lineups, then independently validates 12 finalists; full mode tests every eligible lineup. Intervals quantify sampling uncertainty only. Unit bases, timing, effect stacking and duplicate-Petra handling require real-report validation. Separate widget skills, mixed-tier squads, TG special skills and reinforcements are not modeled. Timeouts remain unresolved, never silently converted to wins. The included automated checks do not validate real-game accuracy.
