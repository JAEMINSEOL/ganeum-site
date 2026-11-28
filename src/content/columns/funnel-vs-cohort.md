---
title: "퍼널에서 이탈 구간 읽는 법"
description: "코호트 분석과 다른 점"
date: 2026-12-01T00:00:00+09:00
tags: ["퍼널 분석", "전환율", "코호트", "이탈"]
draft: false
---
<blockquote><p><strong><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>의 전환율은 분모를 전 단계로 잡는지 첫 단계로 잡는지에 따라 다른 숫자가 되고, 같은 달의 단계별 인원을 나누면 128%도 나옵니다. <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 구간을 읽기 전에 같은 사람들을 따라간 표인지부터 확인해야 합니다.</strong></p></blockquote>

## 들어가며

<p>대시보드의 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a> 차트에 11월 첫 구매 192명, 두 번째 구매 246명이 나란히 있습니다. 두 번째 단계가 첫 단계보다 많아서 전환율이 128%로 표시됩니다. 차트를 만든 사람은 버그를 찾고 있고, 보는 사람은 재구매가 잘되고 있다고 읽습니다.</p>
<p>공개된 소매 거래 데이터의 신규 고객 667명으로 구매 횟수 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>을 만들었습니다. 가장 많은 고객을 잃는 구간은 첫 구매 직후였고(331명), 128%는 같은 달의 단계별 인원을 나눠서 생긴 값이었습니다. 방문, 장바구니, 결제로 이어지는 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>도 읽는 법은 같습니다.</p>

## 같은 사람들을 단계별로 센 표, 퍼널

<p><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 세는 표입니다. 앱이라면 설치, 가입, 첫 결제가 단계이고, 쇼핑몰이라면 방문, 장바구니, 결제가 단계입니다. 이 글에서는 첫 구매, 두 번째 구매, 세 번째 구매로 이어지는 구매 횟수를 단계로 씁니다.</p>
<p>영국 온라인 소매점 데이터에서 2010년 12월부터 2011년 5월 사이에 처음 구매한 고객 667명을 정하고, 각 고객이 첫 구매 뒤 180일 안에 몇 번 구매했는지 셉니다. 구매 한 번은 고객이 구매한 날짜 하루이고, 취소 송장은 뺐습니다. 데이터는 2011년 12월 9일에 끝나며 667명 모두 180일 창이 다 찼습니다.</p>
<figure>
<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="신규 고객 667명의 180일 구매 횟수 퍼널" style="max-width:100%;height:auto">
<g font-size="13" fill="currentColor">
<text x="120" y="41" text-anchor="end">1회 이상</text>
<text x="120" y="81" text-anchor="end">2회 이상</text>
<text x="120" y="121" text-anchor="end">3회 이상</text>
<text x="120" y="161" text-anchor="end">4회 이상</text>
<text x="120" y="201" text-anchor="end">5회 이상</text>
<text x="120" y="241" text-anchor="end">6회 이상</text>
<text x="438" y="41">667명</text>
<text x="438" y="81">336명, 331명 이탈</text>
<text x="289" y="121">189명, 147명 이탈</text>
<text x="223" y="161">108명, 81명 이탈</text>
<text x="187" y="201">65명, 43명 이탈</text>
<text x="167" y="241">45명, 20명 이탈</text>
<text x="320" y="278" text-anchor="middle">검은 막대는 도달한 고객, 빈 막대는 전 단계에서 이탈한 고객</text>
</g>
<g fill="currentColor">
<rect x="130" y="24" width="300" height="26"/>
<rect x="130" y="64" width="151.1" height="26"/>
<rect x="130" y="104" width="85" height="26"/>
<rect x="130" y="144" width="48.6" height="26"/>
<rect x="130" y="184" width="29.2" height="26"/>
<rect x="130" y="224" width="20.2" height="26"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="281.1" y="64" width="148.9" height="26"/>
<rect x="215" y="104" width="66.1" height="26"/>
<rect x="178.6" y="144" width="36.4" height="26"/>
<rect x="159.2" y="184" width="19.4" height="26"/>
<rect x="150.2" y="224" width="9" height="26"/>
</g>
</svg>
<figcaption>그림 1. 2010년 12월부터 2011년 5월 사이 첫 구매 고객 667명의 180일 구매 횟수 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>. 구매 한 번은 구매 일자 하루이고 취소 송장은 제외했습니다. 데이터 끝은 2011년 12월 9일, 마지막 고객의 관찰 일수는 192일로 전원의 창이 다 찼습니다.</figcaption>
</figure>
<p>667명 가운데 두 번 이상 구매한 고객은 336명, 세 번 이상은 189명입니다. 단계마다 인원이 줄어드는 모양 때문에 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>(깔때기)이라는 이름이 붙었습니다. 중요한 조건은 모든 단계가 같은 667명에서 출발한다는 점입니다.</p>
<blockquote><p><strong><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표입니다. 누구를, 어느 기간 동안, 무엇을 한 번으로 세었는지가 먼저 적혀 있어야 합니다.</strong></p></blockquote>

## 전환율의 두 가지 분모와 이탈 인원

<p><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>의 전환율은 두 가지로 계산할 수 있습니다. 전 단계에 도달한 인원으로 나누면 <a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>이고, 첫 단계 인원으로 나누면 <a class="term" href="#term-overall" data-tip="누적 전환율(overall conversion rate): 첫 단계 인원 가운데 이번 단계에 도달한 인원의 비율.">누적 전환율</a>입니다. 세 번째 구매 단계는 <a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>로 56.2%(336명 중 189명), <a class="term" href="#term-overall" data-tip="누적 전환율(overall conversion rate): 첫 단계 인원 가운데 이번 단계에 도달한 인원의 비율.">누적 전환율</a>로 28.3%(667명 중 189명)입니다. 같은 단계의 전환율이 분모에 따라 두 배 가까이 달라집니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>단계</th><th>도달</th><th>누적 전환율 (처음 대비)</th><th>단계 전환율 (전 단계 대비)</th><th>이탈 인원</th></tr></thead>
<tbody>
<tr><td>1회 이상</td><td>667명</td><td>100.0%</td><td></td><td></td></tr>
<tr><td>2회 이상</td><td>336명</td><td>50.4%</td><td>50.4%</td><td>331명</td></tr>
<tr><td>3회 이상</td><td>189명</td><td>28.3%</td><td>56.2%</td><td>147명</td></tr>
<tr><td>4회 이상</td><td>108명</td><td>16.2%</td><td>57.1%</td><td>81명</td></tr>
<tr><td>5회 이상</td><td>65명</td><td>9.7%</td><td>60.2%</td><td>43명</td></tr>
<tr><td>6회 이상</td><td>45명</td><td>6.7%</td><td>69.2%</td><td>20명</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 그림 1의 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>을 두 가지 분모로 계산한 전환율과 단계별 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 인원.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import pandas as pd

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
d = d.dropna(subset=["Customer ID"]).copy()
d["cid"] = d["Customer ID"].astype(int)
d["day"] = d.InvoiceDate.dt.normalize()
d = d[~d.Invoice.astype(str).str.startswith("C")]              # 취소 송장 제외
days = d.groupby(["cid", "day"], as_index=False).size()         # 고객의 구매 일자 하루 = 구매 한 번
days = days.sort_values(["cid", "day"])
days["k"] = days.groupby("cid").cumcount() + 1                  # 몇 번째 구매인지
first = days[days.k == 1].set_index("cid").day.rename("first")
cohort = first[(first >= "2010-12-01") & (first <= "2011-05-31")]
n = len(cohort)
obs = (d.day.max() - cohort).dt.days
print(f"신규 고객 {n}명, 데이터 끝 {d.day.max():%Y-%m-%d}, 180일 창이 다 찬 고객 {(obs >= 180).sum()}명")

x = days[days.cid.isin(cohort.index)].merge(cohort, on="cid")
cnt = x[(x.day - x["first"]).dt.days <= 180].groupby("cid").k.max()   # 180일 안 구매 횟수
prev = n
for k in range(1, 7):
    r = int((cnt >= k).sum())
    print(f"{k}회 이상 {r:>3}명 | 처음 대비 {r/n*100:5.1f}% | 전 단계 대비 {r/prev*100:5.1f}% | 이탈 {prev - r:>3}명")
    prev = r

m = days[days.day.dt.to_period("M") == "2011-11"]                # 스냅샷: 2011년 11월 한 달
a, b = (m.k == 1).sum(), (m.k == 2).sum()
same = m[(m.k == 2) & m.cid.isin(m[m.k == 1].cid)].cid.nunique()
print(f"2011-11 첫 구매 {a}명, 두 번째 구매 {b}명, 비율 {b/a*100:.1f}%, 두 번째 구매자 중 첫 구매도 11월인 고객 {same}명")
# 신규 고객 667명, 데이터 끝 2011-12-09, 180일 창이 다 찬 고객 667명
# 1회 이상 667명 | 처음 대비 100.0% | 전 단계 대비 100.0% | 이탈   0명
# 2회 이상 336명 | 처음 대비  50.4% | 전 단계 대비  50.4% | 이탈 331명
# 3회 이상 189명 | 처음 대비  28.3% | 전 단계 대비  56.2% | 이탈 147명
# 4회 이상 108명 | 처음 대비  16.2% | 전 단계 대비  57.1% | 이탈  81명
# 5회 이상  65명 | 처음 대비   9.7% | 전 단계 대비  60.2% | 이탈  43명
# 6회 이상  45명 | 처음 대비   6.7% | 전 단계 대비  69.2% | 이탈  20명
# 2011-11 첫 구매 192명, 두 번째 구매 246명, 비율 128.1%, 두 번째 구매자 중 첫 구매도 11월인 고객 25명
```

</details>
<p><a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 구간은 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 인원으로 먼저 읽습니다. 가장 많은 고객을 잃는 곳은 첫 구매에서 두 번째 구매로 가는 구간으로, 667명 중 331명이 여기서 멈춥니다. 다음 구간의 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 147명보다 두 배 넘게 많습니다. 개선할 구간의 우선순위는 <a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>이 가장 낮은 곳이 아니라 잃는 인원이 가장 많은 곳에서 정해집니다.</p>
<p><a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>은 뒤로 갈수록 올라갑니다. 50.4%, 56.2%, 57.1%, 60.2%, 69.2%입니다. 뒤쪽 단계가 더 잘 설계되어서가 아니라, 단계를 통과할수록 자주 사는 고객만 남기 때문입니다. 남은 사람이 달라지는 효과는 <a href="https://data-ganeum.com/columns/survivorship-bias/">11편</a>에서 다뤘습니다. <a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>끼리 비교해 뒤쪽 단계가 건강하다고 결론 내리지 않습니다.</p>
<blockquote><p><strong>전환율을 볼 때는 분모가 전 단계인지 첫 단계인지 확인하고, <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 구간은 전환율이 아니라 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 인원으로 먼저 읽습니다. 뒤쪽 단계의 전환율이 높은 것은 남은 사람이 달라서입니다.</strong></p></blockquote>

## 같은 달의 인원을 나눈 값과 퍼널의 차이

<p>서두의 128%는 다른 방식으로 만든 표에서 나옵니다. 2011년 11월 한 달 동안 첫 구매를 한 고객 수와, 같은 달에 두 번째 구매를 한 고객 수를 나란히 놓은 것입니다. 두 번째 구매를 한 246명은 대부분 이전 달에 첫 구매를 한 고객이라서, 11월 첫 구매 192명에서 출발한 사람들이 아닙니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>달</th><th>그 달 첫 구매</th><th>그 달 두 번째 구매</th><th>나눈 값</th><th>두 번째 구매자 중 첫 구매도 그 달인 고객</th></tr></thead>
<tbody>
<tr><td>2011-09</td><td>189명</td><td>133명</td><td>70.4%</td><td>19명 (14.3%)</td></tr>
<tr><td>2011-10</td><td>221명</td><td>164명</td><td>74.2%</td><td>23명 (14.0%)</td></tr>
<tr><td>2011-11</td><td>192명</td><td>246명</td><td>128.1%</td><td>25명 (10.2%)</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 같은 달의 단계별 인원을 나눈 값. 분자와 분모가 서로 다른 사람들이라 전환율이 아닙니다.</p>
<p>그림 3의 나눈 값은 전환율처럼 보이지만 분자와 분모가 다른 사람들입니다. 11월에 두 번째 구매를 한 246명 가운데 첫 구매도 11월인 고객은 25명(10.2%)뿐입니다. 9월의 70.4%와 10월의 74.2%도 100%를 넘지 않았을 뿐 같은 문제를 가지고 있고, 그림 2의 50.4%와 비교할 수 없습니다.</p>
<p>이런 표는 그 달에 단계별 활동이 얼마나 있었는지 보는 용도로는 쓸 수 있습니다. 다만 단계 사이를 나눠 전환율이라고 부르면 안 됩니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>이 되려면 첫 단계 사람들을 정하고 그 사람들만 따라가야 합니다.</p>
<blockquote><p><strong>같은 기간의 단계별 인원을 나눈 값은 분자와 분모가 다른 사람들이라 전환율이 아닙니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 첫 단계에 들어온 사람을 정하고 그 사람들만 따라가서 만듭니다.</strong></p></blockquote>

## 시간을 나누는 코호트, 단계를 나누는 퍼널

<p>그림 2의 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 6개월 동안 들어온 신규 고객을 한 묶음으로 보고 단계 축으로 읽은 것입니다. <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a> 분석은 같은 고객을 첫 구매 월별로 나눠 시간 축으로 읽습니다. 그림 4는 667명을 첫 구매 월별 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>로 나눈 표입니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>첫 구매 월</th><th>신규 고객</th><th>180일 안 2회 이상</th><th>95% 신뢰구간</th><th>3회 이상 (2회 대비)</th></tr></thead>
<tbody>
<tr><td>2010-12</td><td>76명</td><td>25명 (32.9%)</td><td>[23.4%, 44.1%]</td><td>8명 (32.0%)</td></tr>
<tr><td>2011-01</td><td>71명</td><td>36명 (50.7%)</td><td>[39.3%, 62.0%]</td><td>19명 (52.8%)</td></tr>
<tr><td>2011-02</td><td>124명</td><td>59명 (47.6%)</td><td>[39.0%, 56.3%]</td><td>32명 (54.2%)</td></tr>
<tr><td>2011-03</td><td>179명</td><td>96명 (53.6%)</td><td>[46.3%, 60.8%]</td><td>54명 (56.2%)</td></tr>
<tr><td>2011-04</td><td>106명</td><td>58명 (54.7%)</td><td>[45.2%, 63.9%]</td><td>40명 (69.0%)</td></tr>
<tr><td>2011-05</td><td>111명</td><td>62명 (55.9%)</td><td>[46.6%, 64.7%]</td><td>36명 (58.1%)</td></tr>
<tr><td>전체 (그림 2)</td><td>667명</td><td>336명 (50.4%)</td><td>[46.6%, 54.2%]</td><td>189명 (56.2%)</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 첫 구매 월별 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>의 180일 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a> 앞 두 단계. 신뢰구간은 Wilson 방법으로 구했습니다. 여섯 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a> 모두 180일 창이 다 찼습니다.</p>
<p><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>의 50.4%는 월별로 32.9%에서 55.9%까지 흩어져 있던 값을 합친 것입니다. 2010년 12월 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>가 낮은 이유는 이 표만으로 알 수 없지만, 연말에 한 번 사고 떠나는 고객이 많았을 가능성이 있다는 질문은 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>로 나눠야 나옵니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a> 한 장에서는 이 차이가 보이지 않습니다.</p>
<p>두 방법은 답하는 질문이 다릅니다. 고객이 어느 단계에서 빠지는지는 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>이 답하고, 언제 들어온 고객부터 달라졌는지는 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>가 답합니다. 두 방법 모두 <a class="term" href="#term-window" data-tip="관찰 창(observation window): 첫 단계 뒤 다음 단계 도달을 세는 기간. 창이 다 차지 않은 사람은 아직 셀 수 없다.">관찰 창</a>이 다 찬 사람만 세어야 한다는 조건은 같습니다. 창이 덜 찬 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>가 섞이면 생기는 문제는 <a href="https://data-ganeum.com/columns/retention-definitions/">10편</a>과 <a href="https://data-ganeum.com/columns/repurchase-rate/">17편</a>에서 다뤘습니다.</p>
<blockquote><p><strong><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 어느 단계에서 빠지는지에 답하고 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>는 언제 들어온 사람부터 달라졌는지에 답합니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>의 전환율 50.4% 안에는 월별 32.9%에서 55.9%까지의 차이가 들어 있습니다.</strong></p></blockquote>

## 깊은 단계와 작은 세그먼트의 표본

<p><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 뒤로 갈수록 분모가 줄어듭니다. 667명에서 시작해도 다섯 번째 단계의 분모는 108명입니다. 여기에 세그먼트를 나누면 분모는 더 작아집니다. 그림 5는 같은 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>을 영국 고객 589명과 영국 외 고객 78명으로 나눈 것입니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>단계 (전 단계 대비)</th><th>영국 589명</th><th>95% 신뢰구간</th><th>영국 외 78명</th><th>95% 신뢰구간</th></tr></thead>
<tbody>
<tr><td>1회 → 2회</td><td>295명 (50%)</td><td>[46%, 54%]</td><td>41명 (53%)</td><td>[42%, 63%]</td></tr>
<tr><td>2회 → 3회</td><td>164명 (56%)</td><td>[50%, 61%]</td><td>25명 (61%)</td><td>[46%, 74%]</td></tr>
<tr><td>3회 → 4회</td><td>95명 (58%)</td><td>[50%, 65%]</td><td>13명 (52%)</td><td>[33%, 70%]</td></tr>
<tr><td>4회 → 5회</td><td>60명 (63%)</td><td>[53%, 72%]</td><td>5명 (38%)</td><td>[18%, 64%]</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 영국과 영국 외 고객의 <a class="term" href="#term-step" data-tip="단계 전환율(step conversion rate): 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율.">단계 전환율</a>과 Wilson 95% 신뢰구간. 영국 외의 마지막 행은 13명 중 5명입니다.</p>
<p>마지막 행만 보면 영국 외 고객은 네 번째에서 다섯 번째 구매로 가는 전환율이 38%로 영국의 63%보다 훨씬 낮습니다. 그러나 영국 외의 38%는 13명 중 5명이고, 신뢰구간은 18%에서 64%로 폭이 47%p입니다. 두 전환율의 차이는 −24.7%p이고 차이의 95% 신뢰구간은 −52.9%p에서 +3.5%p로 0을 포함합니다. 이 표로는 두 그룹이 다르다고도 같다고도 말할 수 없습니다.</p>
<p>구간 폭은 단계가 깊어질수록 넓어집니다. 영국 외 고객은 첫 구간에서 22%p, 마지막 구간에서 47%p입니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>을 세그먼트로 나눠 보고할 때는 전환율 옆에 분모와 구간을 함께 적고, 분모가 수십 명인 칸의 차이는 판정하지 않습니다. 신뢰구간을 읽는 법은 <a href="https://data-ganeum.com/columns/ci-meaning/">16편</a>에 있습니다.</p>
<blockquote><p><strong><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>의 뒤쪽 단계와 작은 세그먼트는 분모가 수십 명으로 줄어듭니다. 13명 중 5명인 38%의 신뢰구간은 18%에서 64%이고, 이런 칸의 차이는 판정하지 않습니다.</strong></p></blockquote>

## 나가며

<ol>
<li><a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 정해진 사람들을 단계별로 센 표입니다. 전환율은 분모가 전 단계인지 첫 단계인지 확인하고, <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 구간은 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a> 인원으로 먼저 읽습니다. 667명의 <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>에서 가장 큰 <a class="term" href="#term-dropoff" data-tip="이탈(drop-off): 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것. 이탈 인원은 두 단계 도달 인원의 차.">이탈</a>은 첫 구매 뒤의 331명입니다.</li>
<li>같은 달의 단계별 인원을 나누면 분자와 분모가 다른 사람들이 되어 128.1% 같은 값이 나옵니다. <a class="term" href="#term-funnel" data-tip="퍼널(funnel): 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표.">퍼널</a>은 어느 단계에서 빠지는지, <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>는 언제 들어온 사람부터 달라졌는지에 답합니다.</li>
<li>단계가 깊어지고 세그먼트를 나눌수록 분모가 줄어듭니다. 전환율 옆에 분모와 신뢰구간을 적고, 분모가 수십 명인 칸의 차이는 판정하지 않습니다.</li>
</ol>

## 용어

<ul>
<li id="term-funnel"><strong>퍼널(funnel)</strong>: 정해진 사람들이 순서가 있는 단계를 어디까지 통과했는지 센 표입니다. 단계마다 인원이 줄어드는 모양에서 이름이 왔습니다.</li>
<li id="term-step"><strong>단계 전환율(step conversion rate)</strong>: 전 단계에 도달한 인원 가운데 이번 단계에 도달한 인원의 비율입니다.</li>
<li id="term-overall"><strong>누적 전환율(overall conversion rate)</strong>: 첫 단계 인원 가운데 이번 단계에 도달한 인원의 비율입니다. 뒤로 갈수록 작아지기만 합니다.</li>
<li id="term-dropoff"><strong>이탈(drop-off)</strong>: 전 단계에는 도달했지만 이번 단계에 도달하지 못한 것입니다. 이탈 인원은 두 단계 도달 인원의 차입니다.</li>
<li id="term-cohort"><strong>코호트(cohort)</strong>: 같은 시기에 같은 일을 처음 한 고객의 묶음입니다. 이 글에서는 같은 달에 처음 구매한 고객입니다.</li>
<li id="term-window"><strong>관찰 창(observation window)</strong>: 첫 단계 뒤 다음 단계 도달을 세는 기간입니다. 창이 다 차지 않은 사람은 아직 셀 수 없습니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Wilson, E. B. (1927). Probable Inference, the Law of Succession, and Statistical Inference. <em>Journal of the American Statistical Association</em>, 22(158), 209–212.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 고객 ID가 있는 행만 썼습니다. 취소 송장(번호가 C로 시작)은 제외했고, 구매 한 번은 고객이 구매한 날짜 하루입니다. 첫 구매는 데이터가 시작하는 2009년 12월 1일 이후 그 고객의 가장 이른 구매일입니다. 데이터 끝은 2011년 12월 9일이고 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a> 667명의 관찰 일수는 최소 192일이라 180일 창은 전원 다 찼습니다. 그림 3의 달별 인원은 <a class="term" href="#term-cohort" data-tip="코호트(cohort): 같은 시기에 같은 일을 처음 한 고객의 묶음. 이 글에서는 같은 달에 처음 구매한 고객.">코호트</a>와 무관하게 전체 고객에서 센 값입니다. 그림 4와 5의 신뢰구간은 Wilson 방법(95%)이고, 그림 5의 국가는 첫 구매 송장의 국가입니다. 본문의 차이 신뢰구간(−52.9%p에서 +3.5%p)은 두 비율 차이의 정규 근사로 구했고, 같은 표의 Fisher 정확 검정 p값은 0.130입니다. 서두의 대시보드는 그림 3의 11월 값을 바탕으로 만든 가상 예시입니다. 코드 실행 환경은 Python 3.12, pandas 3.1.1, scipy 1.18.1, openpyxl 3.1.5입니다.</p>
