---
title: "어제 숫자가 오늘 바뀌는 이유"
description: "시간대와 날짜 경계"
date: 2026-12-08T00:00:00+09:00
tags: ["시간대", "일별 지표", "날짜 경계", "지표 정의"]
draft: false
---
<blockquote><p><strong>같은 주문 17,582건을 영국 날짜로 묶을 때와 한국 날짜로 묶을 때, 일별 매출은 절반의 날에서 10% 넘게 달라집니다. 주문은 그대로이고 달라진 것은 하루를 끊는 시각과 집계를 돌린 시각입니다.</strong></p></blockquote>

## 들어가며

<p>영국에서 쇼핑몰을 운영하는 팀이 서울에서 대시보드를 봅니다. 11월 10일 매출은 그날 밤 12시에 46,825파운드였고, 다음 날 아침에는 71,008파운드로 바뀌어 있습니다. 분석용 대시보드에는 같은 날 매출이 61,914파운드로 적혀 있습니다. 세 숫자는 같은 주문 테이블에서 나왔고 계산에 틀린 곳은 없습니다.</p>
<p>공개된 소매 거래 데이터의 2011년 주문 17,582건을 영국, 한국, 미국 서부 날짜로 각각 묶어 일별, 요일별, 월별 매출을 비교했습니다. 숫자를 바꾼 원인은 두 가지였습니다. 하루를 어느 시각에서 끊는지, 그리고 집계를 언제 돌리는지입니다.</p>

## 날짜는 시각과 시간대가 함께 정하는 값

<p>주문이 들어온 순간은 하나이지만 그 순간의 날짜는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>마다 다릅니다. 한국은 영국보다 9시간 빠르고, 영국이 <a class="term" href="#term-dst" data-tip="서머타임(daylight saving time): 여름철에 시각을 한 시간 앞당기는 제도. 영국은 3월 말부터 10월 말까지 UTC보다 1시간 빠르다.">서머타임</a>을 쓰는 3월 말부터 10월 말까지는 8시간 빠릅니다. 영국 시각 목요일 15시는 한국 시각으로 금요일 0시입니다. 한국 날짜로 하루를 묶으면 영국 시각 15시부터 다음 날 15시까지가 하루가 됩니다.</p>
<figure>
<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="영국 날짜와 한국 날짜의 하루 경계 비교" style="max-width:100%;height:auto">
<g font-size="13" fill="currentColor">
<text x="52" y="52" text-anchor="end">영국 날짜</text>
<text x="52" y="107" text-anchor="end">주문</text>
<text x="52" y="162" text-anchor="end">한국 날짜</text>
<text x="195" y="52" text-anchor="middle">목요일</text>
<text x="465" y="52" text-anchor="middle">금요일</text>
<text x="144" y="162" text-anchor="middle">목요일</text>
<text x="364" y="162" text-anchor="middle">금요일</text>
<text x="549" y="162" text-anchor="middle">토요일</text>
<text x="178" y="107" text-anchor="middle">6~15시</text>
<text x="448" y="107" text-anchor="middle">6~15시</text>
<text x="320" y="216" text-anchor="middle">검게 칠한 15~20시 주문은 한국 날짜로 다음 날에 들어간다 (서머타임 기간은 16시부터)</text>
<text x="229" y="22" text-anchor="middle">영국 15시 = 한국 0시</text>
<text x="499" y="22" text-anchor="middle">영국 15시 = 한국 0시</text>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="60" y="34" width="270" height="28"/>
<rect x="330" y="34" width="270" height="28"/>
<rect x="127.5" y="89" width="101.25" height="28"/>
<rect x="397.5" y="89" width="101.25" height="28"/>
<path d="M60 144 H228.75 V172 H60"/>
<rect x="228.75" y="144" width="270" height="28"/>
<path d="M600 144 H498.75 V172 H600"/>
</g>
<g fill="currentColor">
<rect x="228.75" y="89" width="56.25" height="28"/>
<rect x="498.75" y="89" width="56.25" height="28"/>
</g>
<g stroke="currentColor" stroke-width="1" stroke-dasharray="4 4">
<line x1="228.75" y1="28" x2="228.75" y2="180"/>
<line x1="498.75" y1="28" x2="498.75" y2="180"/>
</g>
</svg>
<figcaption>그림 1. 영국 날짜와 한국 날짜의 하루 경계. 가로축은 영국 시각이고 <a class="term" href="#term-dst" data-tip="서머타임(daylight saving time): 여름철에 시각을 한 시간 앞당기는 제도. 영국은 3월 말부터 10월 말까지 UTC보다 1시간 빠르다.">서머타임</a>이 아닌 기간 기준입니다. 주문은 영국 시각 6시부터 20시 사이에 들어옵니다.</figcaption>
</figure>
<p>이 쇼핑몰의 주문은 영국 시각 6시에서 20시 사이에 들어오고, 15시 이후 주문이 건수의 23.0%, 매출의 25.3%입니다. 한국 날짜의 경계가 주문이 들어오는 시간 안에 놓여 있어서, 한국 날짜로 묶으면 2,717건(15.5%)이 영국 날짜와 다른 날에 들어갑니다. 미국 서부 날짜로 묶으면 경계가 영국 시각 8시에 놓여 이른 아침 주문 26건만 전날로 넘어갑니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>날짜를 끊는 시간대</th><th>영국 날짜와 다른 날에 들어가는 주문</th><th>주문 건수 비중</th><th>매출 비중</th></tr></thead>
<tbody>
<tr><td>한국 (KST)</td><td>2,717건</td><td>15.5%</td><td>17.4%</td></tr>
<tr><td>미국 서부</td><td>26건</td><td>0.1%</td><td>0.3%</td></tr>
<tr><td><a class="term" href="#term-utc" data-tip="UTC(협정 세계시): 시간대의 기준이 되는 시각. 서버 로그는 흔히 UTC로 기록한다.">UTC</a></td><td>0건</td><td>0.0%</td><td>0.0%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 2011년 1월 1일부터 11월 30일까지 주문 17,582건(송장 기준, 취소 제외)을 다른 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>의 날짜로 묶었을 때 영국 날짜와 달라지는 주문.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import pandas as pd

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
d = d[~d.Invoice.astype(str).str.startswith("C") & (d.Quantity > 0) & (d.Price > 0)].copy()   # 취소, 음수 수량, 단가 0 제외
d["amt"] = d.Quantity * d.Price
inv = d.groupby("Invoice", as_index=False).agg(ts=("InvoiceDate", "min"), amt=("amt", "sum"))   # 송장 한 건 = 주문 한 건
inv = inv[(inv.ts >= "2011-01-01") & (inv.ts < "2011-12-01")].copy()
inv["uk"] = inv.ts.dt.tz_localize("Europe/London")            # 시간대가 적혀 있지 않아 영국 현지 시각으로 가정
inv["kst"] = inv.uk.dt.tz_convert("Asia/Seoul")
inv["la"] = inv.uk.dt.tz_convert("America/Los_Angeles")
for z in ("uk", "kst", "la"):
    inv["d_" + z] = inv[z].dt.tz_localize(None).dt.normalize()  # 그 시간대의 달력 날짜
n, total = len(inv), inv.amt.sum()
print(f"주문 {n:,}건, 매출 {total:,.0f}파운드")
for z in ("kst", "la"):
    moved = inv["d_" + z] != inv.d_uk
    print(f"{z}: 날짜가 달라지는 주문 {moved.sum():,}건 ({moved.mean()*100:.1f}%), 매출의 {inv.amt[moved].sum()/total*100:.1f}%")

uk_day, kst_day = inv.groupby("d_uk").amt.sum(), inv.groupby("d_kst").amt.sum()
gap = (kst_day.reindex(uk_day.index) / uk_day - 1).abs()
print(f"일별 매출 차이 중앙값 {gap.median()*100:.1f}%, 10% 넘게 다른 날 {(gap > 0.10).mean()*100:.1f}%")
print(f"토요일 주문: 영국 날짜 {(inv.d_uk.dt.weekday == 5).sum()}건, 한국 날짜 {(inv.d_kst.dt.weekday == 5).sum()}건")
uk_m, kst_m = inv.groupby(inv.d_uk.dt.to_period("M")).amt.sum(), inv.groupby(inv.d_kst.dt.to_period("M")).amt.sum()
print(f"월별 매출 차이 중앙값 {((kst_m / uk_m - 1).abs().median())*100:.2f}%, 최대 {((kst_m / uk_m - 1).abs().max())*100:.2f}%")

cut = (inv.d_uk + pd.Timedelta(days=1)).dt.tz_localize("Asia/Seoul")   # 영국 날짜의 다음 날 00:00 KST
seen = inv[inv.kst < cut].groupby("d_uk").amt.sum().reindex(uk_day.index, fill_value=0) / uk_day
day = pd.Timestamp("2011-11-10")
print(f"한국 자정에 집계한 영국 날짜 하루: 최종 매출 대비 중앙값 {seen.median()*100:.1f}%")
print(f"2011-11-10: 한국 자정 집계 {uk_day[day]*seen[day]:,.0f}파운드, 최종 {uk_day[day]:,.0f}파운드 ({seen[day]*100:.1f}%)")
# 주문 17,582건, 매출 9,204,146파운드
# kst: 날짜가 달라지는 주문 2,717건 (15.5%), 매출의 17.4%
# la: 날짜가 달라지는 주문 26건 (0.1%), 매출의 0.3%
# 일별 매출 차이 중앙값 10.4%, 10% 넘게 다른 날 50.5%
# 토요일 주문: 영국 날짜 0건, 한국 날짜 297건
# 월별 매출 차이 중앙값 0.42%, 최대 1.96%
# 한국 자정에 집계한 영국 날짜 하루: 최종 매출 대비 중앙값 88.1%
# 2011-11-10: 한국 자정 집계 46,825파운드, 최종 71,008파운드 (65.9%)
```

</details>
<blockquote><p><strong>날짜는 시각과 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>가 함께 정합니다. <a class="term" href="#term-boundary" data-tip="날짜 경계(date boundary): 하루가 끝나고 다음 날이 시작되는 시각. 시간대마다 다른 순간에 놓인다.">날짜 경계</a>가 주문이 몰리는 시간 안에 놓일수록 다른 날로 넘어가는 주문이 많아지고, 이 데이터에서는 한국 날짜로 묶을 때 15.5%가 넘어갑니다.</strong></p></blockquote>

## 같은 주문, 다른 일별 매출

<p>그림 3은 2011년 11월 둘째 주의 일별 매출을 영국 날짜와 한국 날짜로 나란히 놓은 표입니다. 월요일 매출은 한국 날짜로 58.1% 적고 화요일은 65.5% 많습니다. 월요일 매출 85,882파운드 가운데 61,499파운드(71.6%)가 15시 이후에 들어왔고, 그중 52,941파운드는 주문 한 건입니다. 이 매출이 한국 날짜로는 화요일에 들어갑니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>날짜</th><th>영국 날짜 기준 매출</th><th>한국 날짜 기준 매출</th><th>차이</th></tr></thead>
<tbody>
<tr><td>11월 7일 월</td><td>85,882파운드</td><td>35,993파운드</td><td>−58.1%</td></tr>
<tr><td>11월 8일 화</td><td>57,700파운드</td><td>95,518파운드</td><td>+65.5%</td></tr>
<tr><td>11월 9일 수</td><td>66,128파운드</td><td>74,720파운드</td><td>+13.0%</td></tr>
<tr><td>11월 10일 목</td><td>71,008파운드</td><td>61,914파운드</td><td>−12.8%</td></tr>
<tr><td>11월 11일 금</td><td>55,257파운드</td><td>62,985파운드</td><td>+14.0%</td></tr>
<tr><td>11월 12일 토</td><td>0파운드</td><td>16,455파운드</td><td></td></tr>
<tr><td>11월 13일 일</td><td>34,070파운드</td><td>25,766파운드</td><td>−24.4%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 2011년 11월 7일부터 13일까지 일별 매출. 같은 주문을 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>만 바꿔 묶었습니다.</p>
<p>이 주가 유난히 큰 편이지만 방향은 전체 기간에서도 같습니다. 주문이 있는 277일 가운데 50.5%의 날에서 두 기준의 일별 매출이 10% 넘게 달랐고, 차이의 중앙값은 10.4%, 가장 큰 날은 126%였습니다.</p>
<p>서두의 61,914파운드는 그림 3의 목요일 한국 날짜 값입니다. 운영 도구와 분석 대시보드의 일별 숫자가 맞지 않을 때 가장 먼저 확인할 것은 두 시스템이 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>입니다. 주문 데이터나 집계 식을 의심하는 것은 그다음입니다.</p>
<blockquote><p><strong>날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>가 다르면 일별 매출은 절반의 날에서 10% 넘게 달라집니다. 두 시스템의 일별 숫자가 다를 때는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>부터 확인합니다.</strong></p></blockquote>

## 요일 패턴의 이동

<p>이 쇼핑몰은 토요일에 주문을 받지 않습니다. 영국 날짜로 묶으면 11개월 동안 토요일 주문이 0건입니다. 한국 날짜로 묶으면 토요일에 297건, 매출의 1.6%가 생깁니다. 금요일 15시 이후에 들어온 주문입니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>요일</th><th>영국 날짜 기준 매출 비중</th><th>주문</th><th>한국 날짜 기준 매출 비중</th><th>주문</th></tr></thead>
<tbody>
<tr><td>월</td><td>17.1%</td><td>2,766건</td><td>14.0%</td><td>2,567건</td></tr>
<tr><td>화</td><td>21.0%</td><td>3,210건</td><td>21.6%</td><td>3,171건</td></tr>
<tr><td>수</td><td>17.8%</td><td>3,250건</td><td>18.2%</td><td>3,257건</td></tr>
<tr><td>목</td><td>20.7%</td><td>3,608건</td><td>18.1%</td><td>3,127건</td></tr>
<tr><td>금</td><td>15.5%</td><td>2,765건</td><td>19.2%</td><td>3,388건</td></tr>
<tr><td>토</td><td>0.0%</td><td>0건</td><td>1.6%</td><td>297건</td></tr>
<tr><td>일</td><td>8.0%</td><td>1,983건</td><td>7.2%</td><td>1,775건</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 요일별 매출 비중과 주문 수. 2011년 1월 1일부터 11월 30일까지 주문 17,582건.</p>
<p>영국 날짜로는 금요일이 평일 중 매출이 가장 낮은 날(15.5%)인데, 한국 날짜로는 화요일 다음으로 높은 날(19.2%)이 됩니다. 목요일 오후 주문이 금요일로 넘어오기 때문입니다. 월요일은 일요일 오후 주문만 넘겨받고 자기 오후 주문은 화요일에 내주어 17.1%에서 14.0%로 내려갑니다.</p>
<p>요일 효과를 분석할 때 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>가 고객의 생활 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>와 다르면, 휴무일에 매출이 생기고 요일 순위가 바뀝니다. 요일과 시각별 패턴은 고객이 있는 곳의 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>로 묶어야 실제 행동과 맞습니다.</p>
<blockquote><p><strong>요일별 지표는 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>에 따라 순위가 바뀝니다. 영국 날짜로 0건인 토요일 주문이 한국 날짜로는 297건이 됩니다.</strong></p></blockquote>

## 끝나지 않은 하루의 집계

<p>서두의 46,825파운드는 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>는 영국으로 두고, 집계만 한국 자정에 돌린 숫자입니다. 11월의 한국 자정은 영국 시각 15시이므로 영국의 그날은 아직 9시간이 남아 있습니다. 11월 10일은 자정까지 46,825파운드가 들어왔고 영국의 하루가 끝난 뒤 최종 매출은 71,008파운드였습니다. 자정에는 그날 매출의 65.9%만 있었습니다.</p>
<p>277일 전체로 보면 한국 자정에 들어와 있던 매출은 그날 최종 매출의 중앙값 88.1%입니다. 열흘에 하루꼴로는 65.6%에 못 미쳤습니다. 한국 시각 다음 날 9시에 집계하면 영국의 하루가 끝난 뒤라 모든 날이 100%입니다.</p>
<p>어제 숫자가 오늘 올라가 있다면 집계를 돌린 시각에 그 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>의 하루가 끝나 있었는지부터 확인합니다. 앱 로그처럼 기기에서 서버로 늦게 도착하는 데이터가 있을 때도 같은 일이 생깁니다. 이 데이터에는 도착 시각이 없어 <a class="term" href="#term-late" data-tip="지연 적재(late-arriving data): 일이 일어난 뒤 한참 지나서 저장소에 들어오는 데이터. 이미 집계한 날의 숫자를 나중에 바꾼다.">지연 적재</a>의 크기는 재지 못했습니다.</p>
<blockquote><p><strong>집계 시각에 그 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>의 하루가 끝나지 않았다면 어제 숫자는 미완성입니다. 한국 자정에 집계한 영국의 하루는 최종 매출의 중앙값 88.1%였습니다.</strong></p></blockquote>

## 월 단위에서의 차이와 정의에 적을 것

<p><a class="term" href="#term-boundary" data-tip="날짜 경계(date boundary): 하루가 끝나고 다음 날이 시작되는 시각. 시간대마다 다른 순간에 놓인다.">날짜 경계</a>에서 넘어가는 주문은 하루의 끝에만 있으므로, 묶는 단위가 커지면 차이는 작아집니다. 월별 매출은 두 기준의 차이가 중앙값 0.42%, 가장 큰 달이 1.96%였습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>묶는 단위</th><th>영국 날짜와 한국 날짜의 매출 차이, 중앙값</th><th>가장 큰 차이</th></tr></thead>
<tbody>
<tr><td>일 (277일)</td><td>10.4%</td><td>126%</td></tr>
<tr><td>월 (11개월)</td><td>0.42%</td><td>1.96%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 묶는 단위에 따른 두 기준의 매출 차이(절대값).</p>
<p>월 매출 보고에서는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a> 차이를 무시해도 결론이 달라지지 않지만, 일별 추이와 요일 패턴, 설치 당일과 다음 날을 가르는 리텐션에서는 그렇지 않습니다. 일 단위 지표의 정의에는 세 가지를 적습니다. 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>, 집계를 돌리는 시각, 원본 시각이 어느 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>로 기록되었는지입니다.</p>
<p>세 번째는 빠지기 쉽습니다. 이 글의 데이터도 주문 시각에 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>가 적혀 있지 않아 영국 현지 시각으로 가정했습니다. 가정이 틀려 <a class="term" href="#term-utc" data-tip="UTC(협정 세계시): 시간대의 기준이 되는 시각. 서버 로그는 흔히 UTC로 기록한다.">UTC</a>로 기록된 값이었다면 <a class="term" href="#term-dst" data-tip="서머타임(daylight saving time): 여름철에 시각을 한 시간 앞당기는 제도. 영국은 3월 말부터 10월 말까지 UTC보다 1시간 빠르다.">서머타임</a> 기간의 주문은 모두 한 시간씩 밀리고, 위 표의 숫자도 달라집니다. 분석을 맡길 때 시각의 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>를 함께 알려야 하는 이유는 <a href="https://data-ganeum.com/columns/before-you-ask/">15편</a>에 적었습니다.</p>
<blockquote><p><strong>일 단위 지표의 정의에는 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>, 집계 시각, 원본 시각의 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>를 적습니다. 월 단위에서는 두 기준의 차이가 중앙값 0.42%로 줄어듭니다.</strong></p></blockquote>

## 나가며

<ol>
<li>같은 주문 17,582건을 한국 날짜로 묶으면 15.5%가 영국 날짜와 다른 날에 들어가고, 일별 매출은 50.5%의 날에서 10% 넘게 달라집니다. 요일 순위도 바뀌어 영국 날짜로 0건인 토요일에 297건이 생깁니다.</li>
<li>한국 자정에 집계한 영국의 하루는 최종 매출의 중앙값 88.1%입니다. 집계 시각에 그 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>의 하루가 끝나지 않았으면 어제 숫자는 다음 날 올라갑니다.</li>
<li>일 단위 지표의 정의에는 날짜를 끊는 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>, 집계 시각, 원본 시각의 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>를 적습니다. 월 단위에서는 차이가 중앙값 0.42%, 최대 1.96%로 줄어듭니다.</li>
</ol>

## 용어

<ul>
<li id="term-timezone"><strong>시간대(time zone)</strong>: 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준입니다. 한국(KST)은 UTC보다 9시간 빠릅니다.</li>
<li id="term-boundary"><strong>날짜 경계(date boundary)</strong>: 하루가 끝나고 다음 날이 시작되는 시각입니다. 시간대마다 다른 순간에 놓입니다.</li>
<li id="term-utc"><strong>UTC(협정 세계시, Coordinated Universal Time)</strong>: 시간대의 기준이 되는 시각입니다. 서버 로그는 흔히 UTC로 기록합니다.</li>
<li id="term-dst"><strong>서머타임(daylight saving time)</strong>: 여름철에 시각을 한 시간 앞당기는 제도입니다. 영국은 3월 말부터 10월 말까지 UTC보다 1시간 빠릅니다.</li>
<li id="term-late"><strong>지연 적재(late-arriving data)</strong>: 일이 일어난 뒤 한참 지나서 저장소에 들어오는 데이터입니다. 이미 집계한 날의 숫자를 나중에 바꿉니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">IANA. <em>Time Zone Database</em>. https://www.iana.org/time-zones</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 주문 한 건은 송장 한 건, 주문 시각은 송장의 가장 이른 시각입니다. 기간은 2011년 1월 1일부터 11월 30일(영국 시각)까지입니다. 데이터셋 설명에는 주문 시각의 <a class="term" href="#term-timezone" data-tip="시간대(time zone): 같은 순간을 어느 지역의 시각으로 적는지 정하는 기준. 한국(KST)은 UTC보다 9시간 빠르다.">시간대</a>가 없어 영국 현지 시각(Europe/London)으로 가정했고, 한국은 Asia/Seoul, 미국 서부는 America/Los_Angeles로 변환했습니다. 일별 차이는 영국 날짜에 주문이 있는 277일에서 한국 날짜 매출을 영국 날짜 매출로 나눈 값의 절대 차이입니다. 그림 1은 <a class="term" href="#term-dst" data-tip="서머타임(daylight saving time): 여름철에 시각을 한 시간 앞당기는 제도. 영국은 3월 말부터 10월 말까지 UTC보다 1시간 빠르다.">서머타임</a>이 아닌 기간을 기준으로 그린 개념도입니다. 서두의 대시보드 상황은 가상이고 세 숫자는 2011년 11월 10일의 실제 계산값입니다. 코드 실행 환경은 Python 3.12, pandas 3.1.1, openpyxl 3.1.5입니다.</p>
