# skill-buttons

Claude Code 입력창 위에 카테고리별 스킬 버튼 모음을 띄우는 모드입니다.
버튼을 누르면 해당 스킬을 부르는 문장이 입력창에 들어가고, 뒤에 제품명이나 링크만 붙여 보내면 됩니다.
카테고리는 기획·점검, 소재·카피, 리서치, 운영·보고 네 가지이며, "접기" 버튼으로 한 줄로 줄일 수 있습니다.
버튼 이름과 문장은 `hooks/register.tsx` 위쪽의 목록에서 바꿀 수 있습니다.

## 설치

Claude Code 프롬프트에서 (`<계정>`은 이 저장소의 GitHub 계정):

```
/plugin install skill-buttons --marketplace <계정>/skill-buttons
```

marketplace 추가를 묻으면 `y`, 이어서 설치 범위를 고릅니다.

셸에서:

```bash
claude plugin install skill-buttons --marketplace <계정>/skill-buttons
```
