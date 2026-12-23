---
title: "2026/12/17 (목) \n의료데이터 기반 AI Computer Vision 부트캠프를 시작하며"
date: "2026-12-17"
categories: "AI-Bootcamp"
author: "lian"
---

2026년 12월부터 2027년 6월까지, 약 6개월 동안 청년취업사관학교 새싹(SeSAC)의 **「의료데이터 기반 AI·Computer Vision 개발자 양성과정」** 에 참여하게 되었다.

연구실에서 행동 데이터와 영상을 다루면서 "AI로 의료·생명 데이터를 더 잘 다루고 싶다"는 생각을 계속 해왔는데, 이번 과정이 그 생각을 실제 기술로 바꿀 수 있는 기회라고 생각한다. 앞으로 이 **AI-Bootcamp** 카테고리에 매일 배운 내용과 실습한 내용을 기록해 나갈 예정이다.

> 학습 기록 저장소: [Medical-AI-computer-vision](https://github.com/lian-rla/Medical-AI-computer-vision)

## 과정 목표

- Python·SQL 기반 **헬스케어 데이터 처리·분석·시각화** 역량 확보
- Scikit-learn 기반 **질환 위험도 예측** 등 머신러닝 모델 구현 및 평가
- PyTorch·OpenCV·YOLO를 활용한 **Classification·Detection·Segmentation** 구현
- **DICOM 의료영상 전처리** 및 Grad-CAM 등 XAI 기반 결과 해석
- Streamlit 기반 **AI Prototype** 구현 및 Git·GitHub 팀 협업 경험

## 로드맵

2026.12.17부터 2027.06.11까지, 총 120일 동안 아래 로드맵을 따라 진행된다. 다섯 개의 Part로 나뉘어 있고, Part마다 프로젝트가 하나씩 붙어 있다.

![SeSAC 부트캠프 로드맵](./roadmap.png)

| Part | 기간 | 내용 |
| --- | :-: | --- |
| Part.1 기초 다지기 | 12/17 ~ 1/18 | OT, 생성형 AI 기초, Git·GitHub, Python, SQL, 기초 수학·통계 |
| Part.2 데이터 분석 | 1/19 ~ 1/29 | 데이터 분석·시각화 → **PROJECT ①** 헬스케어 데이터 분석·시각화 |
| Part.3 머신러닝 | 2/1 ~ 2/26 | 머신러닝 기초·모델평가, 헬스케어 데이터 ML → **PROJECT ②** 헬스케어 머신러닝 예측 |
| Part.4 딥러닝·Vision AI | 3/2 ~ 4/22 | 생성형 AI 심화, PyTorch, CNN, YOLO, DICOM, 의료영상 AI, 모델 평가·Prototype → **PROJECT ③** 의료영상 Vision AI |
| Part.5 실무·취업 | 4/23 ~ 6/11 | 창업·서비스 기획, Git 협업 실무 → **BIG PROJECT** 기업연계 최종 프로젝트 → 취업·포트폴리오 |

앞으로 이 블로그의 AI-Bootcamp 글들도 이 로드맵 순서대로 쌓아 갈 예정이다.

## 커리큘럼

과정은 크게 네 갈래로 나뉜다. 기초 도구를 익히고 → 데이터를 다루고 → 모델을 만들고 → 의료영상에 적용하는 흐름이다.

### AI 활용 · 협업 · 서비스 기획

| 과목 | 기간 | 주요 내용 |
| --- | :-: | --- |
| 생성형 AI Tool 기반 AI 활용 기초 | 2026.12.18 | 프롬프트 작성, 코드 생성·오류 해결, 책임 있는 AI 활용 |
| Git·GitHub 기초 및 버전관리 | 2026.12.21 | Git 버전관리, GitHub 저장소·포트폴리오 구성 |
| 생성형 AI Tool 기반 AI 활용 심화 | 2027.03.02 | AI 지원 개발 프로세스, 생성 코드 리뷰·테스트·보안 점검 |
| AI·헬스케어 창업 및 서비스 기획 | 2027.04.23 | 시장 문제 발굴, 비즈니스모델·MVP 설계 |
| Git·GitHub 협업 및 버전관리 실무 | 2027.04.26 | branch 전략, PR 코드 리뷰, 병합 충돌 해결 |

### Programming & Data

| 과목 | 기간 | 주요 내용 |
| --- | :-: | --- |
| Python 프로그래밍 및 데이터 처리 기초 | 2026.12.22 ~ 2027.01.06 | 자료형·제어문·함수·클래스, Pandas, Streamlit |
| SQL 기반 데이터 조회 및 분석 | 2027.01.07 ~ 01.13 | 집계·JOIN·서브쿼리, CRUD, MySQL–Streamlit 연동 |
| AI를 위한 기초수학·통계 | 2027.01.14 ~ 01.18 | 벡터·행렬, 확률·분포, 미분·경사하강법 |
| 데이터 분석 및 시각화 | 2027.01.19 ~ 01.25 | EDA, 결측치·이상치 처리, Matplotlib·Seaborn |

### Machine Learning & Deep Learning

| 과목 | 기간 | 주요 내용 |
| --- | :-: | --- |
| 머신러닝 기초와 모델 평가 | 2027.02.01 ~ 02.12 | 회귀·분류, ROC-AUC, 교차 검증, XGBoost·LightGBM |
| 헬스케어 데이터 기반 머신러닝 | 2027.02.15 ~ 02.18 | K-Means·DBSCAN, Optuna, 질환 위험도 예측, SHAP |
| 딥러닝 및 PyTorch 기초 | 2027.03.03 ~ 03.12 | MLP·역전파, 학습 루프, 과적합 방지, CNN, 사전학습 모델 |

### Computer Vision & Medical Imaging

| 과목 | 기간 | 주요 내용 |
| --- | :-: | --- |
| Computer Vision 및 CNN | 2027.03.15 ~ 03.22 | OpenCV 전처리, CNN 분류, 데이터 증강, 전이학습(ResNet) |
| YOLO 기반 Vision AI 실전 | 2027.03.23 ~ 03.30 | CVAT·Roboflow 라벨링, Detection·Segmentation, mAP |
| DICOM 의료영상 데이터 이해 및 전처리 | 2027.03.31 ~ 04.01 | DICOM 구조·태그, HU·Windowing, pydicom·SimpleITK |
| 의료영상 Vision AI 적용 실습 | 2027.04.02 ~ 04.07 | 환자 단위 분할, Classification·Detection, U-Net |
| Vision AI 모델 평가·추론 및 Prototype | 2027.04.08 ~ 04.14 | Dice·IoU, 오류·편향 분석, Grad-CAM, Streamlit |

## 프로젝트

수업 중간중간 미니프로젝트가 있고, 마지막 6주는 기업의 실제 문제를 다루는 팀 프로젝트로 마무리된다.

| 프로젝트 | 기간 | 주제 |
| --- | :-: | --- |
| 미니프로젝트 ① | 2027.01.26 ~ 01.29 | 헬스케어 데이터 분석 및 인사이트 도출 |
| 미니프로젝트 ② | 2027.02.19 ~ 02.26 | 헬스케어 데이터 기반 머신러닝 예측 |
| 미니프로젝트 ③ | 2027.04.15 ~ 04.22 | 의료영상 Vision AI 학습·평가·추론 |
| 최종 프로젝트 | 2027.04.27 ~ 06.09 | 기업 실제 문제 기반 팀 프로젝트 |

## 사용하게 될 기술

- **Programming & Data**: Python, MySQL, Pandas, NumPy
- **Visualization & App**: Matplotlib, Seaborn, Streamlit
- **ML & DL**: Scikit-learn, PyTorch
- **CV & Medical Imaging**: OpenCV, YOLO, pydicom
- **Collaboration & AI Tools**: Git, GitHub, uv, Claude

## 기록 방식

단순히 수업 내용을 옮겨 적기보다는 아래 원칙으로 기록하려고 한다.

1. **날짜별로 정리**해서 학습 흐름을 한눈에 볼 수 있게 한다.
2. 배운 개념은 짧게, **직접 실습하고 막혔던 부분** 위주로 남긴다.
3. 학습 단위마다 의미 있는 커밋을 남긴다. (`docs: Python 조건문 학습 내용 정리` 처럼)

6개월 뒤에 이 글을 다시 열었을 때, 처음보다 훨씬 많은 것을 직접 만들 수 있게 되어 있기를 바란다.
