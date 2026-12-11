import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const isFolded = atom({ plugin: 'skill-buttons', key: 'isFolded' } as const, false)

type Skill = { label: string; text: string }

const CATEGORIES: { name: string; skills: Skill[] }[] = [
  {
    name: '기획·점검',
    skills: [
      { label: '캐물어줘', text: 'grill-me-precheck 스킬로 이 기획 사전 점검해줘. 캐물어줘: ' },
      { label: '공구 체크리스트', text: '공구-체크리스트 스킬로 공구 체크리스트 뽑아줘: ' },
      { label: '돈값 체크', text: 'donkap-check 스킬로 이 제품 돈값 체크해줘: ' },
      { label: '지금 사야 할 이유', text: '지금-사야-할-이유 스킬로 지금 사야 할 이유 찾아줘: ' },
      { label: '기획서 목차', text: '기획서-목차-짜줘 스킬로 기획서 목차 짜줘: ' },
    ],
  },
  {
    name: '소재·카피',
    skills: [
      { label: '소재 도출', text: '소재-각도-도출 스킬로 소재 도출해줘: ' },
      { label: '컨셉 4C', text: 'concept-4c-techtree 스킬로 컨셉 4C 테크트리 진행해줘: ' },
      { label: '커머스 훅', text: 'viral-hooks-ko-commerce 스킬로 한국어 커머스 훅 써줘: ' },
      { label: '릴스 대본', text: 'reels-script-builder 스킬로 릴스 대본 짜줘: ' },
      { label: '유튜브 제목', text: 'youtube-title 스킬로 유튜브 제목 도출해줘: ' },
    ],
  },
  {
    name: '리서치',
    skills: [
      { label: '레퍼런스 찾기', text: 'reference-finder 스킬로 레퍼런스 찾아줘: ' },
      { label: '문장구조 훔치기', text: 'seller-reference-deriver 스킬로 이 셀러에게 맞는 레퍼런스 찾아서 문장구조만 훔쳐와줘: ' },
      { label: '셀러 리서치', text: 'seller-commerce-research 스킬로 셀러 커머스 리서치해줘: ' },
      { label: '공구 엑셀', text: 'groupbuy-excel 스킬로 이 셀러 공구 엑셀로 정리해줘: ' },
      { label: '성분표 분석', text: '성분표-분석 스킬로 성분표 분석해줘: ' },
    ],
  },
  {
    name: '운영·보고',
    skills: [
      { label: '지표 운영자', text: '지표-운영자 스킬로 콘텐츠별 지표 정리해줘: ' },
      { label: '캠페인 결과보고', text: 'campaign-result-report 스킬로 캠페인 결과보고 작성해줘: ' },
      { label: '주간 트렌드', text: 'weekly-trend-report 스킬로 주간 트렌드 리포트 만들어줘: ' },
    ],
  },
]

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)
    const folded = await read($, isFolded)

    const put = async (text: string) => {
      const box = await $.prompt.read()
      const result = box.text.trim() === ''
        ? await $.prompt.fill({ text, mode: 'replace' })
        : await $.prompt.fill({ text: `${text}${box.text}`, mode: 'replace' })
      if (!result.isFilled) {
        $.ui.toast('입력창에 넣지 못했어요')
      }
    }

    const toggle = (
      <Button
        key="sb-toggle"
        label={folded ? '▸ 내 스킬' : '▾ 접기'}
        onPress={() => update($, isFolded, v => !v)}
      />
    )

    if (folded) {
      return <Box>{toggle}</Box>
    }

    return (
      <Box flexDirection="column">
        {CATEGORIES.map(cat => (
          <Box key={cat.name} flexDirection="row" flexWrap="wrap" gap={1}>
            <Text dimColor bold>[{cat.name}]</Text>
            {cat.skills.map(s => (
              <Button key={`sb-${s.label}`} label={s.label} onPress={() => put(s.text)} />
            ))}
          </Box>
        ))}
        <Box>{toggle}</Box>
      </Box>
    )
  })
}
