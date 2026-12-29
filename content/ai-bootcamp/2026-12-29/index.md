---
title: "2026/12/29 (화) \nPython 반복문 — while for 컴프리헨션"
date: "2026-12-29"
categories: "AI-Bootcamp"
author: "lian"
---

Python Day 5. 어제는 환자 **한 명**을 보고 판단하는 조건문이었다면, 오늘은 그 판단을 **여러 명에게 반복**하는 반복문을 배웠다. `while`과 `for`, 그리고 for문을 한 줄로 줄이는 컴프리헨션까지. 어제 계속 헷갈렸던 이상과 초과는 오늘 다 맞았는데, 대신 **엉뚱한 변수를 쓰는** 실수를 세 번 했다.

## while문 기본

`if`는 조건을 한 번만 확인하지만, `while`은 블록을 실행한 뒤 **다시 위로 올라가 조건을 확인**한다. 조건이 거짓이 되면 반복이 끝난다.

![while문 흐름](./02_while_flow.png)

챙겨야 할 것은 세 가지다. **시작값, 조건, 변화.**

```python
# 실습 5-1: 1부터 10까지 더하기
total = 0
n = 1                # 시작값
while n <= 10:       # 조건
    total += n
    n += 1           # 변화
print(total)         # 55
```

스쿼트 3세트를 예로 한 단계씩 따라가 보면 이렇다.

![스쿼트 3세트](./03_while_steps.png)

`count += 1`을 빠뜨리면 조건이 영원히 참이라서 **무한 루프**에 빠진다. 멈추려면 Colab은 정지 버튼, 터미널은 `Ctrl + C`.

## break와 continue

| 키워드 | 하는 일 |
| :---: | --- |
| `break` | 반복문을 **즉시 빠져나옴** |
| `continue` | 이번 회차의 남은 코드만 건너뛰고 **다음 반복으로** |

![break](./06_break.png)

5를 찾은 순간 멈추기 때문에 뒤의 7과 9는 확인조차 하지 않는다.

### `i += 1`은 `continue`보다 위에

![i += 1의 위치](./08_continue_position.png)

`continue`를 만나면 그 아래 코드는 실행되지 않는다. `i += 1`이 아래에 있으면 `i`가 늘어나지 않아서 같은 값만 계속 확인하는 무한 루프가 된다.

```python
# 과제 5-1: 취소한 자리는 건너뛰고, 50분을 넘으면 멈추기
while i < len(waiting):
    name = waiting[i]
    minutes = need_minutes[i]
    i += 1                              # continue보다 먼저!

    if name == "(취소)":
        continue
    if used + minutes > TIME_LEFT:
        print(f"{name}님부터는 오후 진료로 넘깁니다.")
        break

    used += minutes
```

## 일부러 쓰는 무한 루프

`while True`와 `break`를 함께 쓰면 **언제 끝날지 모르지만 특정 조건이 되면 끝내는** 반복을 만들 수 있다. 대표적인 예가 올바른 값이 들어올 때까지 다시 묻기.

![입력값 검사](./10_input_gate.png)

```python
# 실습 5-3
while True:
    hr = int(input("맥박을 입력해주세요 (30 ~ 250)"))
    if 30 <= hr <= 250:
        break
    print(f"{hr} 은(는) 잘못된 값입니다. 다시 입력하세요.")
```

> 입력 단계에서 걸러 주면 잘못된 데이터가 쌓이지 않는다. 나중에 AI를 학습시킬 때 이런 잘못된 값이 성능을 크게 떨어뜨린다고 한다.

횟수를 제한하고 싶으면 **시도 횟수를 세는 변수**(`tries`)와 **성공했는지 기억하는 변수**(`logged_in`)를 함께 쓴다. 실습 5-4의 비밀번호 3회 제한이 이 구조였다.

## for문 기본

`for`는 목록에서 값을 하나씩 꺼내 변수에 담고, 값이 다 떨어지면 끝난다. `i = 0`, `i += 1`, `temps[i]`가 필요 없어서 while보다 훨씬 짧다.

```python
for temp in temps:
    if temp >= 38.0:
        count += 1
```

목록은 복수형(`temps`), 꺼낸 값은 단수형(`temp`)으로 이름 짓는 것이 관습이다.

`for`에 넣을 수 있는 객체를 **이터러블(iterable)** 이라고 한다. 리스트, 튜플, 문자열, 딕셔너리, 집합 모두 가능하다. 숫자는 꺼낼 것이 없어서 `for i in 5:`는 `TypeError`가 난다.

```python
for sbp, dbp in bp_records:       # 튜플은 꺼내면서 바로 언패킹
for key, value in lab.items():    # 딕셔너리는 .items()로 키와 값을 함께
```

### 자주 쓰는 누적 패턴 4가지

![누적 패턴](./12_accumulate.png)

과제 5-2에서는 합계, 모으기, 최댓값 세 가지를 for문 하나에서 처리했다.

```python
for food, sodium in meals:
    total += sodium                  # 합계
    if sodium >= 1000:
        high_foods.append(food)      # 모으기
    if sodium > top_sodium:          # 최댓값 + 그때의 음식 이름
        top_sodium = sodium
        top_food = food
```

**시작값은 for문 위에** 써야 한다. 안에 쓰면 돌 때마다 처음으로 돌아간다.

## range, enumerate, zip

### range — 숫자를 차례대로

![range](./14_range.png)

`range(시작, 끝, 간격)`. **끝 값은 포함되지 않는다.** 슬라이싱과 같은 규칙이다.

### enumerate — 번호와 값을 함께

```python
for i, name in enumerate(waiting, start=1):
    board.append(f"{i}번 : {name}")    # 1번 : 김길동, 2번 : 이길동 ...
```

`start=1`을 빼면 0번부터 시작한다.

### zip — 같은 위치끼리 짝짓기

![zip](./17_zip.png)

과제 5-3처럼 세 목록도 한 번에 묶을 수 있다 → `for meal, b, a in zip(meals, before, after):`

## 중첩 for문

![중첩 for문](./18_nested_flow.png)

바깥 for가 **한 번** 도는 동안 안쪽 for는 **처음부터 끝까지** 돈다. 전체 반복 횟수는 바깥 × 안쪽. 구구단 2단, 3단이면 2 × 9 = 18번이다.

```python
# 과제 5-5: 날짜별 합계와 전체 합계
total = 0
for day in range(len(diarrhea_log)):
    day_total = 0                        # 날마다 0으로 되돌리기
    for count in diarrhea_log[day]:
        day_total += count
    total += day_total
```

`day_total`은 바깥 for 안에, `total`은 바깥 for 위에. 시작값의 위치가 곧 "언제 다시 0이 되는가"를 정한다.

### 영상의 픽셀 하나씩 꺼내기

![픽셀 반복](./19_pixel_loop.png)

> 흑백 영상은 중첩 리스트라서 바깥 for로 **행**을, 안쪽 for로 **픽셀**을 꺼낸다. 영상이 커져도 코드는 그대로다.

## 컴프리헨션

빈 리스트를 만들고 `append()`를 반복하는 for문을 **한 줄로** 줄여 쓰는 방법이다.

![리스트 컴프리헨션](./20_comprehension.png)

읽는 순서는 하나씩 꺼내서 → 조건이 맞으면 → **맨 앞의 값을 담기**.

```python
hypertensive = [sbp for sbp in sbp_list if sbp >= 140]     # 조건에 맞는 값만
clean = [s.strip().upper() for s in raw]                   # 문자열 정리
normalized = [round(p / 255, 2) for p in row]              # 픽셀 0~255 → 0~1
```

### 괄호에 따라 결과가 달라진다

![컴프리헨션 종류](./21_comprehension_types.png)

`( )`로 감싸면 튜플이 나올 것 같지만 **제너레이터**가 만들어진다. 값을 필요할 때마다 하나씩 만들어 주고, 한 번 다 꺼내면 비어 버린다.

> 폴더에서 영상 파일만 골라내고(`endswith(".dcm")`), 픽셀을 255로 나눠 0~1로 맞추는 **정규화**는 영상 전처리에서 정말 자주 쓰는 코드라고 한다.

다만 파이썬다운(Pythonic) 코드의 핵심은 "짧게"가 아니라 **"읽기 쉽게"**. 한 줄이 너무 길어지면 일반 for문이 낫다.

## for와 while 고르기

| | `for` | `while` |
| --- | --- | --- |
| 언제 쓰나 | 횟수나 대상이 **정해져 있을 때** | **언제 끝날지 모를 때** |
| 예 | 환자 명단 전체, 영상의 모든 픽셀 | 올바른 값이 입력될 때까지 |
| 무한 루프 위험 | 거의 없음 | 변화를 빠뜨리면 있음 |

## 실습 리뷰 (Python_Day5_실습.ipynb)

### 종합 실습 — 누적 합계로 상태를 판정했다

일주일 걸음 수를 요일별로 판정하는 문제였다. 8,000보 이상이면 "목표 달성"인데, 7일이 전부 "목표 달성"으로 나왔다.

![누적 합계와 그날 걸음 수 비교](./p01_total_vs_step.png)

```python
# 내가 쓴 코드
if total >= 8000:
elif 5000 <= total < 8000:

# 고친 코드
if step >= 8000:
elif step >= 5000:
```

`total`은 계속 커지기만 하는 누적 합계다. 월요일에 8,500보로 기준을 넘었으니 4,200보밖에 안 걸은 화요일도 "목표 달성"이 된다. 비교해야 할 값은 **그날의 걸음 수** `step`이었다. 고치면 목표 달성은 월, 수, 토 3일이다.

### 찾는 값이 없을 때

| 위치 | 해당 값이 하나도 없으면 |
| --- | --- |
| 5-2 (1) 칼륨 6.0 이상 | `i`가 끝까지 가서 `IndexError` |
| 5-7 (2) 혈당 300 이상 | `-1 + 1` → "**0번째** 측정"이라고 출력 |

주어진 데이터에는 해당 값이 있어서 문제가 없었지만, 없는 경우도 생각해야 한다. 5-7은 `first_high = -1`로 시작했으니 출력 전에 `if first_high == -1:`만 확인하면 된다.

### 그 외

- **[개선]** `for name, temps in zip(names, temps):` → 꺼낸 값이 목록 이름을 덮어써서 반복이 끝나면 `temps` 리스트가 사라진다. 꺼낸 값은 `temp`로
- **[개선]** 5-5에서 `"G"`와 `"C"`를 `if`와 `elif`로 나눠 셈 → `if v in ("G", "C"):` 하나로
- **[개선]** `break`에 "if문 탈출"이라고 주석을 달았는데, 빠져나오는 것은 `if`가 아니라 **반복문**
- **[개선]** PEP 8 → `while n <= 5 :`는 콜론 앞 공백 제거, `print (n)`은 괄호 앞 공백 제거
- **[잘한 점]** `i += 1`을 `continue` 위에 둔 것, 맥박 범위 검사에서 경계값 30을 직접 넣어 본 것, 이상(`>= 37.5`)과 초과(`> 1.2`)를 정확히 구분한 것

## 과제 (Python_Day5_과제.ipynb) — 곱할 값을 잘못 골랐다

![카페인 계산 비교](./a01_caffeine_cups.png)

```python
mg = caffeine_per_cup[drink] * 2.5     # 내가 쓴 코드 → 650mg
mg = caffeine_per_cup[drink] * cups    # 고친 코드   → 340mg
```

청소년의 하루 카페인 섭취량을 구하는 문제였다. `2.5`는 **몸무게 1kg당 권고량**이라 권고량을 구할 때만 쓰는 숫자인데, 잔 수 대신 곱해 버렸다. 권고량 초과분도 220mg이 아니라 530mg으로 나왔다.

> **출력에 이미 힌트가 있었다.**
> 아메리카노는 1잔에 150mg인데 "아메리카노 1잔: 375.0mg"이라고 찍혔다. 숫자를 한 번만 읽어 봤어도 찾을 수 있었다.

### 이름 대신 나이를 담았다

![담을 값과 조건](./a02_name_vs_age.png)

성인의 **이름** 목록을 만드는 문제였는데 `[45, 32, 67, 52]`가 나왔다. 조건은 맞았고 맨 앞의 **담을 값**만 틀렸다. 조건에 쓴 키와 담을 키는 달라도 된다.

### 그 외

- **[개선]** `[name["name"] for name in patients]` → 꺼낸 값은 이름이 아니라 환자 딕셔너리이므로 `p["name"] for p in patients`
- **[잘한 점]** `continue`와 `break`의 위치를 정확히 잡은 것, `zip`으로 세 목록을 묶고 `meals[no - 1]`로 번호를 다시 인덱스로 바꾼 것, `day_total`과 `total`의 시작 위치를 구분한 것, 딕셔너리 컴프리헨션으로 성인 BMI를 정리한 것

## 오늘의 회고

- `while`은 **시작값, 조건, 변화** 세 가지. 변화를 빠뜨리면 무한 루프
- `break`는 반복 끝, `continue`는 이번 회차만 건너뛰기 → `i += 1`은 `continue`보다 위에
- 횟수나 대상이 정해져 있으면 `for`, 언제 끝날지 모르면 `while`
- 누적 패턴(합계, 개수, 최댓값, 모으기)의 시작값은 **for문 위에**
- `range`의 끝은 미포함, 번호가 필요하면 `enumerate`, 짝지을 때는 `zip`
- 중첩 for는 바깥 한 번마다 안쪽 전체 → 영상의 행과 픽셀
- 컴프리헨션: `[담을 값 for 변수 in 목록 if 조건]`

어제의 경계값은 오늘 다 맞았다. 대신 `total`과 `step`, `2.5`와 `cups`, `age`와 `name`까지, 문법은 맞는데 **변수를 잘못 고른** 실수가 세 번 나왔다. 셋 다 에러는 없었지만 출력만 제대로 읽었어도 이상하다는 걸 알 수 있었다. 반복문은 한 번 틀리면 틀린 결과도 반복된다. 다음부터는 **첫 줄 출력 하나라도 손으로 계산해서** 맞춰 보기.
