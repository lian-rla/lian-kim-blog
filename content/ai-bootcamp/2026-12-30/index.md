---
title: "2026/12/30 (수) \nPython 함수 — def lambda 데코레이터"
date: "2026-12-30"
categories: "AI-Bootcamp"
author: "lian"
---

Python Day 6. 어제까지는 같은 코드를 반복문으로 여러 번 돌렸다면, 오늘은 자주 쓰는 코드를 **하나로 묶어 이름을 붙이는** 함수를 배웠다. `def`로 만드는 기본부터 `return`, 인수를 넣는 여러 방법, 변수의 범위, 그리고 `lambda`와 데코레이터까지. 오늘 고칠 곳은 대부분 **함수 안이 아니라 함수를 부르는 줄**에 있었다.

## 함수 기본

함수는 값을 넣으면 정해 둔 규칙대로 계산해서 돌려주는 기계다. 한 번 만들어 두면 이름만 불러서 몇 번이든 쓸 수 있다.

![함수는 입력을 받아 결과를 돌려주는 기계](./02_function_machine.png)

`print()`, `len()`, `max()`는 Python이 미리 만들어 둔 **내장 함수**이고, `def`로 만드는 것은 **내가 만드는 함수**다.

![함수 정의 구조](./03_def_anatomy.png)

- 이름은 하는 일을 알 수 있게 동사로 시작 (`calculate_map`, `classify_bmi`)
- 콜론과 들여쓰기로 함수에 속한 코드의 범위를 표시. `if`, `for`와 같은 방식이다

### 정의만 하면 실행되지 않는다

![정의와 호출](./04_define_vs_call.png)

함수는 **괄호를 붙여 호출해야** 실행되고, 호출하기 전에 정의되어 있어야 한다. 내용을 아직 못 정했으면 `pass`로 자리를 채운다. 비워 두면 에러가 난다.

### 매개변수와 인수

| 용어 | 뜻 | 예 |
| :---: | --- | --- |
| 매개변수 (parameter) | 함수를 **만들 때** 괄호 안에 쓰는 변수 이름 | `def show_info(name, age):` |
| 인수 (argument) | 함수를 **부를 때** 넣는 실제 값 | `show_info("홍길동", 20)` |

![인수는 순서대로 들어감](./05_param_order.png)

인수는 순서대로 들어간다. 순서를 바꿔 넣어도 에러 없이 `20, 홍길동세`처럼 **의미만 틀린 결과**가 나온다.

## return

### print와 return의 차이

![print와 return 비교](./06_print_vs_return.png)

| | `print` | `return` |
| --- | --- | --- |
| 하는 일 | 화면에 보여 주기만 함 | 함수를 호출한 곳으로 값을 돌려줌 |
| 변수에 저장 | `None`이 저장됨 | 결과가 저장됨 |
| 다른 계산에 사용 | 불가능 | 가능 |

### return을 만나면 함수는 끝

![return에서 종료](./07_return_stops.png)

그래서 `else`가 없어도 된다. 비교 결과가 이미 `True` / `False`라면 `if` 없이 그대로 돌려주면 된다.

```python
# 실습 6-2 (1)
def check_temp(temp: float) -> str:
    if temp >= 38.0:
        return "발열"
    return "정상"          # 위의 return을 만나지 않았을 때만 실행

# 실습 6-2 (2)
def is_fever(temp: float) -> bool:
    return temp >= 38.0
```

### 여러 값을 한 번에 돌려주기

![튜플로 돌려받아 언패킹](./08_return_tuple.png)

```python
# 실습 6-2 (4)
def summarize(values: list[int]) -> tuple[int, int, float]:
    return min(values), max(values), sum(values) / len(values)

low, high, avg = summarize(numbers)      # 20 100 51.25
```

> `image, label = load_sample(index)`처럼 영상과 정답을 함께 돌려받는 모양이 영상 AI 코드에 자주 나온다고 한다.

## 인수를 넣는 여러 가지 방법

### 기본값

![기본값](./09_default_value.png)

```python
# 실습 6-3 (1)
def total_water(cups, ml=200):
    return cups * ml
```

생략하면 정해 둔 값을 쓴다. 기본값이 있는 매개변수는 **뒤쪽에** 둬야 한다. `def f(ml=200, cups):`는 `SyntaxError`.

### 키워드 인수

![위치 인수와 키워드 인수](./10_keyword_args.png)

```python
# 과제 6-2: 순서를 바꿔도 이름으로 찾아 들어감
bmr_younghee = bmr(age=67, sex="여", weight_kg=63, height_cm=155)
```

위치 인수와 섞어 쓸 때는 **키워드 인수가 뒤**에 와야 한다. 라이브러리 함수는 기본값이 많아서 `train(data, epochs=50, batch_size=32)`처럼 바꿀 것만 키워드로 넣는다.

### *args와 **kwargs

![args와 kwargs](./11_args_kwargs.png)

| 쓰는 법 | 받는 모양 | 함수 안에서는 | 오늘 쓴 곳 |
| --- | --- | :---: | --- |
| `*values` | `118, 122, 126` | 튜플 | 6-3 (4) 혈압 평균 |
| `**results` | `WBC=12.3, Hb=13.0` | 딕셔너리 | 6-3 (5) 이상 검사 찾기 |

`args`, `kwargs`라는 이름은 관습일 뿐이고 중요한 것은 **별표의 개수**다.

![정상 범위와 검사 결과](./12_find_abnormal.png)

```python
# 실습 6-3 (5)
def find_abnormal(**results):
    abnormal = []
    for key, value in results.items():
        low, high = CBC[key]                 # 기준 튜플 언패킹
        if not low <= value <= high:
            abnormal.append(key)
    return abnormal                          # ['WBC', 'PLT']
```

## 타입 힌트와 docstring

| 타입 힌트 | 뜻 |
| --- | --- |
| `int` · `float` · `str` · `bool` | 정수 · 실수 · 문자열 · 참/거짓 |
| `list[int]` | 정수가 들어 있는 리스트 |
| `dict[str, float]` | 키는 문자열, 값은 실수인 딕셔너리 |
| `tuple[int, int]` | 정수 2개짜리 튜플 |
| `None` | 돌려주는 값이 없음 |
| `str \| None` | 문자열이거나 값이 없음 |

타입 힌트는 **설명일 뿐 강제하지 않는다.** `add(a: int, b: int)`에 `"3", "5"`를 넣어도 에러 없이 `35`가 나온다.

```python
# 과제 6-1
def waist_hip_ratio(waist_cm: float, hip_cm: float) -> float:
    """허리·엉덩이 비율을 계산한다.

    waist_cm: 허리둘레 (cm)
    hip_cm: 엉덩이둘레 (cm)
    반환: 허리둘레 ÷ 엉덩이둘레 (소수점 둘째 자리 반올림)
    """
    return round(waist_cm / hip_cm, 2)
```

docstring은 `help(waist_hip_ratio)`로 다시 볼 수 있다. **단위는 꼭 적기.** 키가 `m`인지 `cm`인지에 따라 BMI가 완전히 달라진다.

## 변수의 범위 (LEGB)

| 순서 | 범위 | 뜻 |
| :---: | --- | --- |
| 1 | **L**ocal (지역) | 지금 실행 중인 함수 안 |
| 2 | **E**nclosing (감싸는 함수) | 함수 안에 함수가 있을 때 바깥쪽 함수 안 |
| 3 | **G**lobal (전역) | 파일의 맨 바깥 |
| 4 | **B**uilt-in (내장) | Python이 미리 만들어 둔 이름 |

![실습 6-5에서 변수를 찾은 위치](./14_legb_lookup.png)

안쪽에서 바깥쪽으로 찾아서 가장 먼저 찾은 값을 쓰고, 끝까지 없으면 `NameError`가 난다.

### 함수 안에서 만든 변수는 밖을 바꾸지 않는다

```python
# 과제 6-4
waiting = 3              # 전역 변수

def call_next():
    waiting = 2          # 이름만 같은 새 지역 변수
    print("A:", waiting)     # A: 2

call_next()
print("D:", waiting)         # D: 3  ← 그대로
```

| 하려는 일 | 결과 |
| --- | --- |
| 함수 안에서 전역 변수 **읽기** | 가능 |
| 함수 밖에서 지역 변수 읽기 | `NameError` |
| 함수 안에서 `count = count + 1`로 전역 변수 바꾸기 | `UnboundLocalError` |

값을 바꾸고 싶으면 `global` 대신 **인수로 받고 `return`으로 돌려주기**.

### 내장 함수 이름을 변수로 쓰지 않기

![전역 변수가 내장 함수를 가림](./15_builtin_shadow.png)

`max`, `min`, `sum`, `len`, `list`, `str`, `id`, `input` 같은 이름을 변수로 쓰면 내장 함수가 가려진다. 이미 덮어썼다면 `del max`로 지우면 된다.

## 함수 조합하기

![bmi_report 흐름](./16_compose.png)

```python
# 실습 6-6
def bmi_report(name, weight, height):
    value = bmi(weight, height)          # 계산하는 함수
    text = classify_bmi(value)           # 판정하는 함수
    return f"{name}: BMI {value:.1f} {text}"
```

```python
# 과제 6-5: 여러 값을 돌려받아 필요한 값만 다음 함수로
def glucose_report(name: str, values: list[int]) -> str:
    low, high, swing = glucose_summary(values)
    return f"{name} | 최저 {low} · 최고 {high} · 변동폭 {swing} | {classify_low(low)}"
```

### 영상 AI 전처리도 함수의 연결

![영상 AI 전처리 파이프라인](./17_pipeline.png)

> 불러오기 → 관심 영역 자르기 → 크기 맞추기 → 0~1 정규화 → 예측. 각 단계가 함수 하나다. 작은 함수를 잘 만들어 두면 큰 작업은 그 함수들을 이어 붙이기만 하면 된다.

## lambda와 데코레이터

### lambda — 이름 없는 한 줄 함수

`lambda 매개변수: 값` 형태로, `return`을 쓰지 않아도 콜론 뒤의 값이 돌려진다. 복잡해지면 `def`를 쓰는 것이 낫다. 주로 `sorted`, `max`의 **기준**으로 쓴다.

![약 개수로 정렬](./19_sorted_key.png)

```python
# 과제 6-6 (1), (2)
by_meds = sorted(patients, key=lambda p: p["meds"], reverse=True)
highest_bmi = max(patients, key=lambda p: p["weight"] / (p["height"] / 100) ** 2)
```

`sorted`가 환자를 하나씩 `p`에 넣고, 돌려받은 값을 기준으로 정렬한다. `max`가 돌려주는 것은 BMI 숫자가 아니라 **환자 딕셔너리**라서 이름은 `highest_bmi["name"]`으로 꺼낸다.

### 확률이 가장 높은 진단 고르기 (argmax)

![argmax](./20_argmax.png)

```python
probs = {"정상": 0.08, "폐렴": 0.71, "결핵": 0.15, "폐암": 0.06}
prediction = max(probs, key=lambda k: probs[k])      # 폐렴
```

> 분류 AI는 진단마다 확률을 내놓고, 가장 높은 것을 최종 예측으로 고른다. 한 줄짜리 `lambda`가 AI의 마지막 단계와 같은 모양이었다.

### map과 filter

| 하고 싶은 일 | map / filter | 컴프리헨션 |
| --- | --- | --- |
| 모두 변환 | `list(map(lambda p: p["name"], patients))` | `[p["name"] for p in patients]` |
| 조건에 맞는 것만 | `list(filter(lambda p: p["age"] < 19, patients))` | `[p for p in patients if p["age"] < 19]` |

결과를 보려면 `list()`로 감싸야 한다. Python에서는 어제 배운 컴프리헨션을 더 많이 쓴다.

### 데코레이터 — 함수를 포장해서 기능 덧붙이기

![데코레이터](./22_decorator.png)

```python
# 실습 6-8
def timer(func):                 # 꾸밀 함수를 받아서
    def wrapper():
        start = time.time()
        func()                   # 원래 함수 실행
        end = time.time()
        print(f"실행 시간: {end - start:.5f}초")
    return wrapper               # 포장한 함수를 돌려줌 (괄호 없음)

@timer                           # greet = timer(greet)와 같은 뜻
def greet():
    print("안녕하세요!")
```

- 원래 함수의 코드는 한 줄도 바뀌지 않는다. `@timer()`처럼 괄호를 붙이면 에러
- 이 `timer`는 **인수가 없는 함수에만** 붙일 수 있다. 인수가 있는 함수까지 꾸미려면 `wrapper(*args, **kwargs)`로 받아서 그대로 넘기기
- 앞으로 만날 것: `@st.cache_data` (Streamlit), `@torch.no_grad()` (PyTorch)

## 종합 실습 — 응급실 임상 판정 툴킷

![함수 4개로 두 환자 판정](./23_triage_toolkit.png)

작은 판정 함수 4개를 만들고, `triage_report()`가 모두 불러서 보고서를 출력하는 문제다. 아직 빈칸을 채우지 못해서 정답 코드에서 핵심만 옮겨 두었다.

```python
def shock_index(hr, sbp):
    si = hr / sbp
    if si >= 0.9:
        return round(si, 2), "쇼크 의심"      # 지수와 판정을 튜플로
    return round(si, 2), "정상"

def qsofa(rr, gcs, sbp):
    return (rr >= 22) + (gcs < 15) + (sbp <= 100)    # True는 1, False는 0
```

여기서도 이상(`>=`)과 초과(`>`) 구분이 나온다. 체온은 38도 **이상**이 발열, 맥박은 100회 **초과**가 빈맥이다.

## 실습 리뷰 (Python_Day6_실습.ipynb)

### round의 괄호가 한 칸 일찍 닫혔다

![round 괄호 위치](./p01_round_parenthesis.png)

```python
print(round(calculate_map(120,80)),2)      # 내가 쓴 코드 → 93 2
print(round(calculate_map(120, 80), 2))    # 고친 코드   → 93.33
```

`calculate_map` 함수 자체는 맞았다. `round(값)`이 먼저 닫혀서 정수로 반올림된 `93`과 `2`가 `print`에 따로 들어갔다.

### 매개변수를 추가하고 호출은 그대로 뒀다

```python
# 내가 쓴 코드: 지금 다시 실행하면 greet()에서 TypeError (name이 없음)
def greet(name) :
    print(f"안녕하세요, 저는{name} 홍길동입니다.")
greet()

# 고친 코드
def greet(name):
    print(f"안녕하세요, 저는 {name}입니다.")
greet("홍길동")
```

노트북에 저장된 출력은 **함수를 고치기 전 결과**였다. 함수를 고치면 정의 셀과 호출 셀을 모두 다시 실행해야 한다. 문장에 `홍길동`도 남아 있어서 `greet("김철수")`는 "저는김철수 홍길동입니다."가 된다.

### 그 외

- **[수정 필요]** 6-5 변수 메모에 `outer`의 `b`를 20으로 적었지만 코드에서는 `b = 200`. 출력 예측 네 줄은 모두 정답
- **[개선]** 6-3 (3) `count_fever`가 개수가 아니라 리스트를 돌려줌 → 개수를 원하면 `len()`으로 감싸고, 목록을 원하면 이름을 `find_fever`로
- **[개선]** 6-4 `if female == True:` → `if female:`. 불리언은 비교하지 않고 그대로
- **[개선]** PEP 8 → `weight_kg : float`는 `weight_kg: float`, `-> float :`는 `-> float:`
- **[남은 실습]** 6-7 (2)~(7) lambda, 6-8 데코레이터 실행, 종합 실습
- **[잘한 점]** `if` 없이 비교 결과를 바로 `return`한 것, `.items()`와 언패킹으로 `not low <= value <= high`까지 정확히 쓴 것, 매개변수 이름에 단위(`weight_kg`, `height_m`)를 넣은 것, 계산 · 판정 · 출력을 함수별로 나눈 것

## 과제 (Python_Day6_과제.ipynb) — 여섯 문제 모두 정답

다시 실행해서 확인해 보니 여섯 문제 모두 맞는 결과가 나왔다. 다만 주어진 데이터가 아닌 값이 들어왔을 때를 생각하지 않은 부분이 있었다.

### "남"이 아니면 모두 여자로 처리됐다

![성별 입력에 따른 판정](./a01_sex_else.png)

```python
# 고친 코드: 정해 둔 값이 아니면 알려 주기
if sex == "남":
    return waist_cm >= 90
if sex == "여":
    return waist_cm >= 85
raise ValueError("sex는 '남' 또는 '여'로 입력하세요")
```

`else`로 처리하면 `"M"`이나 `"남자"`가 들어왔을 때 **에러 없이 틀린 판정**이 나온다. `raise`는 일부러 에러를 내는 키워드로, 예외 처리 시간에 배운다고 한다.

### 그 외

- **[개선]** 6-3 `sum(drinks.values())` → 만들어 둔 함수를 다시 써서 `total_caffeine(*drinks.values())`. 정의할 때의 `*`는 **모으기**, 호출할 때의 `*`는 **풀기**
- **[개선]** 6-6 (1) `reverse=1`도 동작하지만 `reverse=True`가 뜻이 분명함
- **[잘한 점]** 기본값과 키워드 인수를 쓸 곳을 구분한 것, `2.5`를 `mg_per_kg`라는 기본값으로 빼서 어제 `2.5`를 잘못 곱한 실수를 바로잡은 것, 지역 변수와 전역 변수의 출력을 모두 맞힌 것, `elif` 없이 `return`으로 구간을 나눈 것, `max`의 결과가 환자 딕셔너리인 것까지 이해한 것

## 오늘의 회고

- 함수는 `def`로 만들고 **괄호를 붙여 호출해야** 실행된다
- `print`는 보여 주기만, `return`은 값을 돌려준다. `return`이 없으면 `None`
- `return`을 만나면 함수는 끝. 여러 값은 튜플로 나와서 언패킹
- 기본값 매개변수는 뒤쪽에, 키워드 인수는 순서와 상관없음
- `*args`는 튜플, `**kwargs`는 딕셔너리
- 타입 힌트와 docstring은 읽는 사람을 위한 설명 → **단위** 꼭 적기
- 변수는 **지역 → 감싸는 함수 → 전역 → 내장** 순서로 찾는다
- `lambda`는 `sorted`, `max`의 기준으로, 데코레이터는 원래 함수를 그대로 두고 기능만 덧붙인다

어제는 변수를 잘못 고르는 실수를 세 번 했는데, 오늘 과제에서는 어제 잘못 곱했던 `2.5`를 기본값으로 빼면서 바로잡았다. 대신 실습에서는 `round`의 괄호, 인수 없이 부른 `greet()`처럼 **함수를 부르는 줄**에서 실수가 나왔다. 함수를 고치면 그 함수를 부르는 곳도 같이 확인하기. 그리고 남은 lambda 실습과 종합 실습은 내일 수업 전에 마저 풀어 보기.
