---
title: "2026/12/21 (월) \nGit·GitHub 기초와 첫 커밋, 첫 push"
date: "2026-12-21"
categories: "AI-Bootcamp"
author: "lian"
---

오늘은 **Git·GitHub 기초 및 버전 관리** 수업이었다. 터미널 명령어부터 시작해서, 내 컴퓨터에서 첫 커밋을 만들고 GitHub에 올린 뒤 부트캠프 포트폴리오 저장소까지 세팅했다.

## 배운 내용 간단 정리

![버전 관리 전후 비교](./01_version_control.png)

- **버전 관리**: 파일이 바뀌어 온 과정을 시점별로 기록하고, 언제든 그 시점으로 돌아갈 수 있게 하는 것. `보고서_최종_진짜최종.docx` 문제를 해결해 준다.
- **Git vs GitHub**: Git은 내 컴퓨터에서 동작하는 버전 관리 프로그램(카메라), GitHub은 그 기록을 올려 공유·협업하는 웹사이트(클라우드 앨범).
- **Git의 3개 영역**: 작업 폴더(책상) → `git add` → 스테이징 영역(이번에 기록할 것 고르기) → `git commit` → 저장소(기록 보관소)

![Git의 3개 영역](./04_three_areas.png)

- **파일 상태**: Untracked → (add) → Staged → (commit) → Unmodified → (수정) → Modified

![파일 상태 변화](./05_file_status.png)

- **좋은 커밋**: "한 문장으로 설명할 수 있는 변경" 하나마다, `유형: 변경 내용` 형식으로. (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`)
- **push/pull의 단위는 커밋**: 커밋하지 않은 변경은 GitHub에 올라가지 않는다.

## 실습 내용

### 1. Git 설치 & 초기 설정

macOS라서 Homebrew로 설치하고, 컴퓨터마다 한 번만 하면 되는 설정을 했다.

```bash
brew install git
git --version

git config --global user.name "이름"
git config --global user.email "GitHub 가입 이메일"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global --list
```

`user.email`이 GitHub 가입 이메일과 다르면 커밋이 내 것으로 인정되지 않아 **잔디가 안 채워진다**는 점을 기억해 두자.

### 2. 터미널로 수업용 폴더 만들기

```bash
cd ~
mkdir sesac && cd sesac
mkdir git-practice && cd git-practice
pwd          # .../sesac/git-practice 로 끝나면 성공
code .       # VS Code로 열기
```

폴더 이름에는 한글과 띄어쓰기를 쓰지 않고 영문 소문자와 `-`로 짓는 습관도 들였다.

### 3. 첫 커밋 만들기

`git init`으로 저장소를 만들고(`ls -al`로 숨김 폴더 `.git` 확인), `about-me.md`에 이름과 관심 분야를 적었다. 단계마다 `git status`가 어떻게 바뀌는지 관찰한 게 이해에 큰 도움이 됐다.

```bash
git status                     # Untracked files: about-me.md
git add about-me.md
git status                     # Changes to be committed
git commit -m "자기소개 파일 추가"
git status                     # nothing to commit, working tree clean → 성공
```

### 4. 올리면 안 되는 파일 숨기기 — `.gitignore`

일부러 `private-memo.txt`, `local.env`, `data/my-data.csv`를 만들고, `.gitignore`에 아래처럼 적었다.

```text
private-memo.txt
data/
*.env
```

`git status`에 `.gitignore`만 보이면 성공이다. VS Code 탐색기에서도 무시된 파일은 회색으로 표시된다.

![데이터 관리 원칙](./07_data_rule.png)

의료 AI를 공부하는 입장에서 특히 중요하게 느낀 부분이다. **환자 데이터, 의료영상, 모델 파일, API 키**는 절대 GitHub에 올리지 않고, `data/`, `models/` 폴더에 두고 `.gitignore`로 제외한다. 대신 README에 데이터 받는 방법을 적어 둔다. 그리고 이미 커밋한 파일은 `.gitignore`에 적어도 계속 추적되기 때문에 `git rm --cached 파일명`으로 추적을 해제해야 한다. (과거 커밋에는 여전히 남아 있으니 주의)

### 5. GitHub에 올리기 (push)

GitHub에서 `git-practice` 저장소를 만들고(README/.gitignore/license는 체크하지 않음) 연결했다.

```bash
git remote add origin 저장소주소
git remote -v
git push origin main
```

GitHub 웹에서 `about-me.md`, `.gitignore`는 보이고 `private-memo.txt`, `data/`는 **보이지 않는 것**까지 확인했다.

### 6. 포트폴리오 저장소 clone & pull

![clone 후 push 흐름](./09_clone_flow.png)

포트폴리오 템플릿에서 *Use this template*으로 내 저장소를 만들고 `~/sesac`에서 clone했다. 이 저장소가 바로 앞으로 부트캠프 기록을 남길 [Medical-AI-computer-vision](https://github.com/lian-rla/Medical-AI-computer-vision)이다. README의 Growth Log *Before* 칸을 채우고 add → commit → push 했다.

그다음 GitHub 웹에서 README를 직접 수정·커밋하고, `git pull origin main`으로 내 컴퓨터에 반영하는 것까지 해봤다.

![pull 습관](./10_pull_habit.png)

**pull → 작업 → pull → push** 습관을 들이는 게 목표!

## 실습하며 만난 에러들

| 에러 | 원인 | 해결 |
| --- | --- | --- |
| `fatal: 'origin' does not appear to be a git repository` | 원격 저장소를 연결하지 않음 | `git remote add origin 주소` |
| `! [rejected] main -> main (fetch first)` | GitHub에 내 컴퓨터에 없는 커밋이 있음 | 먼저 `git pull` 후 push |
| 안쪽 폴더가 제대로 안 올라감 | 저장소 안에 clone해서 *저장소 안의 저장소*가 됨 | clone은 저장소 **밖**에서 하기 |

그리고 터미널에서는 GitHub 비밀번호로 push할 수 없고, 브라우저 로그인이나 **PAT(Personal Access Token)** 를 써야 한다는 것도 이번에 알았다.

## 새롭게 알게 된 점

- Git은 리누스 토르발스가 2005년에 리눅스 개발을 위해 **2주 만에** 만든 프로그램이다.
- `git clone`한 저장소는 `git init`, `git remote add` 없이 바로 push할 수 있다.
- 되돌리기 명령도 정리해 둠: `git restore`(수정 취소), `git restore --staged`(add 취소), `git commit --amend`(메시지 수정), `git reset --soft HEAD~1`(커밋 취소·변경 유지), `git revert`(취소 커밋 생성)

## 다음에 더 공부할 것

- 브랜치 만들기와 병합(merge)
- 충돌(conflict) 해결
- Pull Request, 코드 리뷰, Issues를 이용한 팀 협업
