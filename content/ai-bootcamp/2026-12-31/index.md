---
title: "2026/12/31 (목) \nPython 객체지향 — 클래스 객체 메서드"
date: "2026-12-31"
categories: "AI-Bootcamp"
author: "lian"
---

Python Day 7. 어제는 자주 쓰는 코드를 함수로 묶었다면, 오늘은 **데이터와 함수를 한 덩어리로** 묶는 클래스를 배웠다. 객체와 클래스의 뜻부터 `__init__`과 `self`, 클래스 속성, 메서드의 세 종류까지. 오늘은 코드가 틀린 것만큼이나 **셀을 실행한 순서** 때문에 생긴 문제가 많았다.

## 객체

Python에서 다루는 데이터 하나하나가 객체다. 숫자, 문자열, 리스트도 모두 Python이 미리 만들어 둔 객체이고, 변수는 그 객체에 붙인 이름표다.

![같은 객체와 다른 객체](./01_label_and_object.png)

| 연산자 | 비교하는 것 |
| :---: | --- |
| `==` | 두 **값**이 같은지 |
| `is` | 두 변수가 **같은 객체**를 가리키는지 |

### 객체는 데이터와 기능을 함께 가진다

![속성과 메서드](./02_attribute_method.png)

점 뒤에 값만 있으면 **속성**, 괄호가 있으면 **메서드**다. 이미 써 온 `"pneumonia".upper()`, `[3, 1, 2].sort()`도 객체가 가진 메서드였다.

## 클래스

클래스는 **설계도**, 객체는 그 설계도로 만든 **실제 대상**이다. 빈 등록 양식과 내용을 채운 양식으로 생각하면 쉽다.

![빈 등록 양식과 채운 양식](./03_class_form.png)

### 클래스가 필요한 이유

![변수, 딕셔너리, 클래스 비교](./04_why_class.png)

딕셔너리는 함수를 부를 때마다 데이터를 넘겨줘야 하지만, 클래스는 데이터와 기능이 한 객체 안에 있다.

### 용어 정리

| 용어 | 뜻 | 예 |
| :---: | --- | --- |
| 클래스 (class) | 객체를 만드는 설계도 | `class Animal:` |
| 객체 (object) | 클래스로 만든 실제 대상 | `dog1` |
| 인스턴스 (instance) | 객체와 같은 말. 어느 클래스에서 만들어졌는지 강조할 때 | `dog1`은 `Animal`의 인스턴스 |
| 속성 (attribute) | 객체가 가진 데이터 | `dog1.name` |
| 메서드 (method) | 클래스 안에 정의한 함수 | `dog1.human_age()` |
| 생성자 (constructor) | 객체를 만들 때 자동으로 실행되는 메서드 | `__init__` |

이름 짓는 방식도 다르다. 클래스는 `AnimalManager`처럼 단어 첫 글자를 대문자로 쓰는 **PascalCase**, 함수와 변수는 `human_age`처럼 밑줄로 잇는 **snake_case**.

## 생성자 `__init__`과 self

### 객체를 만들면 `__init__`이 자동으로 실행된다

![생성자 실행 순서](./06_init_flow.png)

```python
# 실습 7-2
class Animal:
    def __init__(self, name, age=1):     # age는 생략하면 1
        self.name = name
        self.age = age
        print(f"{self.name} 등록완료")

dog1 = Animal("초코", 3)                 # 초코 등록완료
dog2 = Animal("보리", age=1)             # 키워드 인수도 가능
```

- 필수 값을 빠뜨리면 `TypeError`. 이름 없는 객체가 만들어지는 실수를 미리 막아 준다
- `return`으로 값을 돌려주지 않는다. 만들어진 객체는 Python이 알아서 돌려준다
- 매개변수로 받지 않은 속성도 만들 수 있다 → 과제 7-2의 `self.medications = []`

### self는 지금 다루는 객체 자신

![self가 가리키는 객체](./07_self.png)

`self`는 메서드의 **첫 번째 매개변수**다. 호출할 때는 Python이 자동으로 넣어 주므로 쓰지 않는다. `self.속성`으로 데이터를, `self.메서드()`로 같은 객체의 다른 메서드를 사용한다.

### 자주 하는 실수

| 잘못 쓴 코드 | 결과 |
| --- | --- |
| `name = name` | `self.`가 없어서 지역 변수가 되어 사라짐 → `dog1.name`에서 `AttributeError` |
| `def __init__(name):` | `self`를 빠뜨림 → `Animal("초코")`에서 `TypeError` |
| `def _init_(...)` | 밑줄이 하나씩이라 자동 실행되지 않음 → `Animal("초코")`에서 `TypeError` |

## 클래스 속성과 인스턴스 속성

![클래스 속성과 인스턴스 속성](./09_class_vs_instance.png)

| | 클래스 속성 | 인스턴스 속성 |
| --- | --- | --- |
| 만드는 위치 | 클래스 안, 메서드 바깥 | 메서드 안 (주로 `__init__`) |
| 만드는 방법 | `clinic = "새싹 동물병원"` | `self.name = name` |
| 저장 개수 | 클래스에 1개 | 객체마다 1개씩 |
| 언제 쓰나 | 공통인 값, 전체 개수 세기 | 객체마다 다른 값 |

### 전체 개수 세기

![count가 늘어나는 과정](./10_count.png)

```python
# 실습 7-3
class Animal:
    clinic = "새싹 동물병원"
    count = 0

    def __init__(self, name):
        self.name = name
        Animal.count += 1        # 클래스 이름으로 바꾸기
```

`self.count += 1`로 쓰면 그 객체에만 `count`가 새로 생기고 `Animal.count`는 0 그대로다.

### 객체를 통해 값을 바꾸면

![객체에서 먼저 찾고 없으면 클래스에서 찾음](./11_clinic_shadow.png)

| 코드 | 바뀌는 곳 |
| --- | --- |
| `Animal.clinic = "새싹 24시 동물병원"` | 클래스 속성 → 모든 객체에 반영 |
| `dog1.clinic = "행복 동물병원"` | `dog1`에만 새 인스턴스 속성이 생김 |

어제 배운 LEGB처럼 여기서도 **가까운 곳부터** 찾는다. 객체에서 먼저 찾고, 없으면 클래스에서 찾는다.

## 메서드의 세 종류

![인스턴스, 클래스, 정적 메서드](./12_method_types.png)

| 이런 값이 필요하면 | 종류 | 실습 7-4 | 과제 7-3 |
| --- | --- | --- | --- |
| 객체마다 다른 값 | 인스턴스 메서드 | `human_age()` | `level()`, `summary()` |
| 클래스 전체의 값 | 클래스 메서드 | `total_count()` | `total_count()` |
| 넘겨받은 값만 | 정적 메서드 | `is_valid_age(age)` | `is_valid(sbp, dbp)` |

```python
# 실습 7-4
    def human_age(self):                 # 인스턴스 메서드
        return self.age * 7

    @classmethod
    def total_count(cls):                # 클래스 메서드
        return cls.count

    @staticmethod
    def is_valid_age(age):               # 정적 메서드
        return isinstance(age, int) and 0 <= age <= 30
```

- `isinstance(값, 자료형)`은 값이 그 자료형이면 `True`. `"세살"`은 `int`가 아니라서 `False`
- `@`로 시작하는 줄은 어제 배운 **데코레이터**
- 정적 메서드는 객체를 만들기 **전에** 값을 검사할 때 편리하다 → `BloodPressure.is_valid(148, 94)`

## 클래스로 환자 관리하기

종합 실습과 과제는 모두 환자를 다루는 클래스였다.

### 환자 정보와 기능을 하나로

![환자 클래스](./13_patient_class.png)

```python
# 종합 실습 1, 과제 7-1
def bmi(self):
    height_m = self.height_cm / 100              # cm → m
    return round(self.weight_kg / height_m ** 2, 1)

def summary(self):
    return f"[{self.patient_id}] {self.name} ({self.age}세, {self.sex}) BMI {self.bmi()}"
```

### 먹으면 안 되는 약 막기

![약을 추가하기 전에 확인하는 순서](./14_medication_gate.png)

```python
# 과제 7-2
def add(self, drug):
    if drug in self.allergies:                   # 막을 경우를 먼저 확인
        return f"{drug}: 알레르기 약물이라 추가할 수 없습니다"
    if drug in self.medications:
        return f"{drug}: 이미 복용 중인 약입니다"
    self.medications.append(drug)                # 여기까지 오면 추가해도 되는 약
    return f"{drug}: 추가 완료 (현재 {len(self.medications)}개)"
```

`def remove(self, drug)`는 내가 만든 메서드이고, 그 안에서 쓰는 `self.medications.remove(drug)`는 리스트의 메서드다. 이름만 같고 서로 다르다.

### 혈압 단계 나누기

![혈압 단계](./15_bp_level.png)

단계 판정은 하나만 넘어도 해당되니 `or`, 올바른 값인지는 모두 만족해야 하니 `and`. 그리고 **높은 기준부터** 확인해야 한다. "주의"를 먼저 검사하면 148/94도 "주의"가 된다.

### 객체를 리스트에 담기

![전체 환자와 대기 명단](./16_clinic_queue.png)

```python
# 과제 7-4
def register(self, patient):
    self.patients.append(patient)                # 객체도 리스트에 담을 수 있음
    self.waiting.append(patient)
    return f"{patient.name}님 접수 완료 (대기 {len(self.waiting)}번)"

def call_next(self):
    if len(self.waiting) == 0:                   # 빈 리스트에서 pop하면 IndexError
        return "대기 중인 환자가 없습니다"
    patient = self.waiting.pop(0)                # 맨 앞 환자 꺼내기
    return f"{patient.name}님, 진료실로 들어오세요."
```

두 리스트는 서로 다른 리스트라서 `waiting`에서 꺼내도 `patients`에는 남아 있다.

> PyTorch의 AI 모델도 `class MyModel(nn.Module):`처럼 클래스로 만든다고 한다. `__init__`에서 층을 준비하고, 메서드에서 영상을 계산하는 구조다.

## 실습 리뷰 (Python_Day7_실습.ipynb)

### 종합 실습 — summary()에서 None이 나왔다

![print와 return의 차이](./p01_print_none.png)

```python
# 내가 쓴 코드
print(f"[{self.patient_id}] {self.name} ({self.age}세,{self.sex}) BMI {self.bmi()}")

# 고친 코드
return f"[{self.patient_id}] {self.name} ({self.age}세, {self.sex}) BMI {self.bmi()}"
```

문제는 문자열을 **돌려주라고** 했고, 확인 셀이 이미 `print(minjun.summary())`로 출력하고 있었다. 메서드 안에서 `print`만 하면 돌려주는 값이 없어서 `None`이 한 번 더 찍힌다. 어제 배운 `print`와 `return`의 차이가 메서드에서도 그대로였다.

### 클래스를 다시 실행하고 객체는 그대로 뒀다

![옛 클래스로 만든 객체](./p02_old_object.png)

실습 7-3에서 `Animal.clinic`을 바꿨는데 `cat1.clinic`은 "새싹 동물병원"으로 나왔다. 코드는 맞았고 **실행 순서**가 원인이었다. 실행 번호를 보면 객체를 만든 셀이 30번, 클래스 셀이 31번. 객체는 다시 실행하기 **전의** 클래스로 만든 것이었다. 위에서부터 순서대로 실행하면 "새싹 24시 동물병원"이 나온다.

### 빈 클래스 정의가 없었다

```python
# 내가 쓴 코드: 위 셀의 Animal은 name이 필수라서 TypeError
dog1 = Animal()

# 고친 코드: 빈 클래스를 먼저 정의
class Animal:
    pass

dog1 = Animal()
cat1 = Animal()
```

실습 7-1은 고치기 전에는 전체 실행을 하면 이 셀에서 멈췄고, 지금은 끝까지 오류 없이 실행된다.

### 그 외

- **[수정 필요]** 7-1에서 `cat1`을 `car1`로 적음. 위 셀에서 만든 `cat1`이 남아 있어서 오류가 나지 않았을 뿐이다
- **[개선]** 7-2에서 `dog1`에 객체를 두 번 만들어 앞의 객체는 쓸 수 없게 됨. 문제에서 요구한 `print(dog1.name, dog1.age)`도 추가하기
- **[개선]** PEP 8 → 키워드 인수의 `=`에는 공백을 넣지 않고 `age=1`, 콜론 앞도 붙여서 `class Animal:`
- **[잘한 점]** `==`와 `is`의 차이를 메모로 정리한 것, 위치 인수와 키워드 인수, 기본값을 모두 써 본 것, 세 종류의 메서드를 `self`와 `cls`까지 정확히 쓴 것, `summary()` 안에서 `self.bmi()`를 다시 사용한 것

## 과제 (Python_Day7_과제.ipynb) — 확인 셀을 통과해도 틀릴 수 있다

틀렸던 세 곳을 모두 고쳤고, 위에서부터 다시 실행해서 맞는 결과가 나오는 것을 확인했다.

### is_valid의 sbp와 dbp가 바뀌었다

![잘못된 혈압이 통과되는 예](./a01_is_valid.png)

```python
return sbp > dbp and sbp >= 40 and dbp <= 250      # 내가 쓴 코드
return sbp > dbp and dbp >= 40 and sbp <= 250      # 고친 코드
```

확인 셀에 있던 두 값(148/94, 94/148)은 어느 코드로 해도 결과가 같아서 **틀린 것이 드러나지 않았다.** 300/100이나 100/30처럼 기준을 벗어난 값을 넣어 봐야 차이가 보인다.

### 7-1을 실행하지 않아서 NameError

![7-1과 7-4의 관계](./a02_cell_dependency.png)

`Clinic` 클래스는 처음부터 맞았다. 7-4 확인 셀이 7-1의 `Patient`와 `minjun`을 쓰는데 7-1을 실행하지 않은 것이 원인이었다. 7-1의 두 셀을 먼저 실행해서 해결했다.

`Patient`를 고쳤다면 `minjun`도 **다시 만들어야** 한다. 안 그러면 김민준 줄에만 `None`이 남는다. 실습 7-3과 같은 원인이다.

### 그 외

- **[수정 완료]** 7-1 `summary()`도 종합 실습과 같은 `print` 문제. 7-4의 `report()`가 이 메서드를 쓰기 때문에 7-4 출력에도 `None`이 나왔고, 7-1을 고치니 함께 사라졌다
- **[개선]** `return(...)`의 바깥 괄호는 없어도 됨. `return`은 함수가 아니라 키워드
- **[개선]** 7-2 동작은 모두 맞지만 출력 문구의 띄어쓰기와 마침표가 예시와 조금씩 다름 → `당뇨약 : 추가 완료 (현재1개)`는 `당뇨약: 추가 완료 (현재 1개)`로
- **[잘한 점]** 막을 경우를 먼저 `return`해서 `else` 없이 쓴 것, 높은 기준부터 검사하고 `or`를 정확히 쓴 것, `pop(0)` 전에 빈 명단인지 확인한 것, `patients`와 `waiting`을 따로 만든 것

## 오늘의 회고

- 클래스는 **설계도**, 객체는 설계도로 만든 **실제 대상**. 객체와 인스턴스는 같은 말
- 점 뒤에 값만 있으면 속성, 괄호가 있으면 메서드
- `__init__`은 객체를 만들 때 자동으로 실행되어 처음 속성을 설정
- `self`는 지금 다루는 객체 자신. `self.`를 빠뜨리면 지역 변수가 되어 사라진다
- 클래스 속성은 모두가 공유, 인스턴스 속성은 객체마다 따로. 공유하는 값은 **클래스 이름으로** 바꾸기
- 객체의 값이 필요하면 `self`, 클래스 전체의 값이면 `cls`, 둘 다 필요 없으면 `@staticmethod`
- 객체도 리스트에 담아 `for`로 하나씩 꺼내 쓸 수 있다

어제 "함수를 고치면 부르는 곳도 같이 확인하기"라고 적었는데, 오늘은 거기에 하나가 더 붙었다. 클래스를 고치면 **클래스 셀 → 객체를 만드는 셀 → 확인 셀** 순서로 모두 다시 실행하기. 그리고 `is_valid`처럼 확인 셀을 통과해도 틀린 코드일 수 있으니, 기준을 벗어난 값을 직접 넣어서 확인하기.
