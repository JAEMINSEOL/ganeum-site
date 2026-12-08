---
title: "빌드를 올렸더니 지표가 떨어졌습니다"
description: "전후 비교가 틀리는 다섯 가지 이유"
date: 2026-12-22T00:00:00+09:00
tags: ["전후 비교", "계절성", "평균으로의 회귀", "지표 해석"]
draft: false
---
<blockquote><p><strong>아무 변경도 없던 날짜 88개를 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>로 놓고 전후 4주 매출을 비교하면, 52.3%의 날짜에서 매출이 10% 넘게 달라집니다. 개편 뒤의 하락이 개편 때문인지는 <a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>만으로 정할 수 없습니다.</strong></p></blockquote>

## 들어가며

<p>새 버전을 배포하고 4주가 지났습니다. 배포 전 4주보다 매출이 12% 낮습니다. 회의에서는 되돌리자는 의견과 조금 더 지켜보자는 의견이 갈립니다. 양쪽 모두 12%가 새 버전이 만든 숫자라는 전제에서 말하고 있습니다.</p>
<p>영국 온라인 소매점의 2년치 주문에서 아무 변경도 없던 월요일 88개를 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>로 놓고 같은 <a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>를 했습니다. 12% 이상 떨어진 날짜가 11개 나왔습니다. 전후 차이를 만든 것은 <a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>, 영업일 수, 고객 구성, <a class="term" href="#term-rtm" data-tip="평균으로의 회귀(regression to the mean): 유난히 높거나 낮았던 값 뒤에는 평소 수준에 가까운 값이 나오기 쉬운 현상.">평균으로의 회귀</a>, 덜 찬 <a class="term" href="#term-window" data-tip="관찰 창(observation window): 한 고객의 지표를 세는 기간. 창이 다 차지 않은 고객은 아직 셀 수 없다.">관찰 창</a> 다섯 가지였습니다.</p>

## 변경이 없던 날짜 88개의 전후 4주

<p>2010년 3월부터 2011년 10월까지의 매주 월요일을 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>로 정하고, 그날 앞 28일과 뒤 28일의 매출 합을 비교했습니다. 변경이 없던 날짜에서 나온 차이는 <a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>라는 방법이 만든 크기입니다.</p>
<figure>
<svg viewBox="0 0 640 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="변경이 없던 날짜 88개의 전후 4주 매출 변화 분포" style="max-width:100%;height:auto">
<line x1="60" y1="200" x2="590" y2="200" stroke="currentColor" stroke-width="1"/>
<g stroke="currentColor" stroke-width="1.5">
<rect x="70" y="172.7" width="54" height="27.3" fill="currentColor"/>
<rect x="134" y="186.4" width="54" height="13.6" fill="currentColor"/>
<rect x="198" y="138.6" width="54" height="61.4" fill="currentColor"/>
<rect x="262" y="50.0" width="54" height="150.0" fill="none"/>
<rect x="326" y="63.6" width="54" height="136.4" fill="none"/>
<rect x="390" y="145.5" width="54" height="54.5" fill="currentColor"/>
<rect x="454" y="138.6" width="54" height="61.4" fill="currentColor"/>
<rect x="518" y="104.5" width="54" height="95.5" fill="currentColor"/>
</g>
<g font-size="13" fill="currentColor">
<text x="97" y="166.7" text-anchor="middle">4</text><text x="97" y="218" text-anchor="middle" font-size="12">−30% 이하</text>
<text x="161" y="180.4" text-anchor="middle">2</text><text x="161" y="218" text-anchor="middle" font-size="12">−30~−20</text>
<text x="225" y="132.6" text-anchor="middle">9</text><text x="225" y="218" text-anchor="middle" font-size="12">−20~−10</text>
<text x="289" y="44.0" text-anchor="middle">22</text><text x="289" y="218" text-anchor="middle" font-size="12">−10~0</text>
<text x="353" y="57.6" text-anchor="middle">20</text><text x="353" y="218" text-anchor="middle" font-size="12">0~10</text>
<text x="417" y="139.5" text-anchor="middle">8</text><text x="417" y="218" text-anchor="middle" font-size="12">10~20</text>
<text x="481" y="132.6" text-anchor="middle">9</text><text x="481" y="218" text-anchor="middle" font-size="12">20~30</text>
<text x="545" y="98.5" text-anchor="middle">14</text><text x="545" y="218" text-anchor="middle" font-size="12">30% 초과</text>
<text x="325" y="242" text-anchor="middle">전 4주 대비 후 4주 매출 변화, 막대 위 숫자는 날짜 수</text>
<text x="325" y="258" text-anchor="middle" font-size="12">검은 막대는 10% 넘게 변한 날짜</text>
</g>
</svg>
<figcaption>그림 1. <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a> 88개의 전후 4주 매출 변화 분포. 주문은 송장 기준이고 취소 송장은 제외했습니다. 데이터는 2009년 12월 1일부터 2011년 12월 9일까지입니다.</figcaption>
</figure>
<p>변화의 절대값 중앙값은 10.3%이고, 12% 넘게 떨어진 날짜는 여덟 번에 한 번꼴입니다. 실제 개편의 전후 차이가 이 분포 안에 있으면 개편의 효과와 평소의 변동을 가를 수 없습니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
d = d[~d.Invoice.astype(str).str.startswith("C") & (d.Quantity > 0) & (d.Price > 0)].copy()   # 취소, 음수 수량, 단가 0 제외
d["amt"] = d.Quantity * d.Price
inv = d.groupby("Invoice", as_index=False).agg(ts=("InvoiceDate", "min"), amt=("amt", "sum"), cid=("Customer ID", "first"))   # 송장 한 건 = 주문 한 건
inv["day"] = inv.ts.dt.normalize()
W = pd.Timedelta(days=28)
dates = pd.date_range("2010-03-01", "2011-10-31", freq="W-MON")       # 변경이 없던 월요일 88개를 가짜 개편일로
rev = lambda a, b: inv[(inv.day >= a) & (inv.day < b)].amt.sum()
r = pd.DataFrame({"prior": [(rev(D - W, D) / rev(D - 2 * W, D - W) - 1) * 100 for D in dates],    # 직전 4주의 변화
                  "chg": [(rev(D, D + W) / rev(D - W, D) - 1) * 100 for D in dates]}, index=dates)  # 전 4주 대비 후 4주
print(f"가짜 개편일 {len(r)}개: 변화 절대값 중앙값 {r.chg.abs().median():.1f}%, 10% 넘게 변한 날짜 {(r.chg.abs() > 10).mean()*100:.1f}%, -12% 이하 {(r.chg <= -12).sum()}개")
for name, months in (("2~8월", range(2, 9)), ("9~11월", (9, 10, 11)), ("12~1월", (12, 1))):
    g = r[r.index.month.isin(list(months))]
    print(f"  {name} 날짜 {len(g)}개: 평균 {g.chg.mean():+.1f}%")
low, high = r[r.prior <= r.prior.quantile(0.2)], r[r.prior >= r.prior.quantile(0.8)]
print(f"직전 변화 하위 20% ({len(low)}개): 그 뒤 평균 {low.chg.mean():+.1f}%, 오른 날짜 {(low.chg > 0).mean()*100:.1f}%")
print(f"직전 변화 상위 20% ({len(high)}개): 그 뒤 평균 {high.chg.mean():+.1f}%, 오른 날짜 {(high.chg > 0).mean()*100:.1f}%")

m = inv.dropna(subset=["cid"])                                          # 신규 고객의 30일 안 재구매율, 개편 4주 뒤에 집계
days = m.groupby(["cid", "day"], as_index=False).size().sort_values(["cid", "day"])
days["k"] = days.groupby("cid").cumcount() + 1
c = pd.DataFrame({"first": days[days.k == 1].set_index("cid").day, "second": days[days.k == 2].set_index("cid").day})
c["in30"] = (c.second - c["first"]).dt.days <= 30
seen, full = [], []
for D in dates[(dates >= "2010-06-07") & (dates <= "2011-10-10")]:   # 후 4주 고객의 30일 창이 데이터 끝(2011-12-09) 전에 다 차는 날짜만
    before, after = c[(c["first"] >= D - W) & (c["first"] < D)], c[(c["first"] >= D) & (c["first"] < D + W)]
    seen.append(((after.in30 & (after.second <= D + W)).mean() - (before.in30 & (before.second <= D + W)).mean()) * 100)
    full.append((after.in30.mean() - before.in30.mean()) * 100)
print(f"30일 재구매율의 전후 차이: 집계일 기준 평균 {np.mean(seen):+.1f}%p, 창이 다 찬 뒤 평균 {np.mean(full):+.1f}%p")
# 가짜 개편일 88개: 변화 절대값 중앙값 10.3%, 10% 넘게 변한 날짜 52.3%, -12% 이하 11개
#   2~8월 날짜 57개: 평균 +3.2%
#   9~11월 날짜 22개: 평균 +31.7%
#   12~1월 날짜 9개: 평균 -24.5%
# 직전 변화 하위 20% (18개): 그 뒤 평균 +16.1%, 오른 날짜 72.2%
# 직전 변화 상위 20% (18개): 그 뒤 평균 -11.1%, 오른 날짜 33.3%
# 30일 재구매율의 전후 차이: 집계일 기준 평균 -9.2%p, 창이 다 찬 뒤 평균 +0.6%p
```

</details>
<blockquote><p><strong>전후 차이는 변경이 없던 날짜의 전후 차이 분포와 견주어 읽습니다.</strong></p></blockquote>

## 계절과 추세

<div class="table-scroll">
<table>
<thead><tr><th>가짜 개편일이 속한 달</th><th>날짜 수</th><th>전후 4주 매출 변화 평균</th><th>매출이 오른 날짜</th></tr></thead>
<tbody>
<tr><td>2~8월</td><td>57개</td><td>+3.2%</td><td>50.9%</td></tr>
<tr><td>9~11월</td><td>22개</td><td>+31.7%</td><td>90.9%</td></tr>
<tr><td>12~1월</td><td>9개</td><td>−24.5%</td><td>22.2%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>이 속한 달에 따른 전후 4주 매출 변화.</p>
<p>선물용품을 파는 이 쇼핑몰은 가을에 매출이 오르고 연말 휴무 뒤에 내려갑니다. 9월에 배포한 개편은 내용과 무관하게 성공으로 보이고 12월에 배포한 개편은 실패로 보입니다. 전년 같은 주의 변화로 나눠 <a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>을 빼도 2011년 날짜 35개의 변화 절대값 중앙값은 10.8%에서 9.7%로만 줄었습니다. 2년치 데이터로는 <a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>을 다 걷어내지 못합니다.</p>
<blockquote><p><strong>같은 시기의 평소 변화를 빼지 않은 전후 차이에는 <a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>이 들어 있습니다.</strong></p></blockquote>

## 영업일 수

<div class="table-scroll">
<table>
<thead><tr><th>가짜 개편일</th><th>주문이 있던 날 (전 → 후)</th><th>총 매출 변화</th><th>영업일당 매출 변화</th></tr></thead>
<tbody>
<tr><td>2011-04-18 (부활절 연휴 직전)</td><td>24일 → 19일</td><td>−6.3%</td><td>+18.4%</td></tr>
<tr><td>2010-12-27 (연말 휴무 기간)</td><td>22일 → 17일</td><td>−61.3%</td><td>−49.9%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 전후 4주의 영업일 수가 다른 두 날짜. 영업일은 주문이 한 건이라도 있던 날입니다.</p>
<p>같은 28일이어도 공휴일과 휴무가 끼면 영업일 수가 달라집니다. 88개 가운데 51개(58.0%)에서 전후 영업일 수가 달랐습니다. 부활절 연휴가 낀 2011년 4월은 총 매출로는 하락, 영업일당 매출로는 상승입니다. 하루 단위 지표로 바꾸면 이 차이는 사라지지만 <a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>까지 사라지지는 않습니다.</p>
<blockquote><p><strong>전후 기간의 영업일 수가 다르면 합계가 아니라 영업일당 값으로 비교합니다.</strong></p></blockquote>

## 고객 구성

<div class="table-scroll">
<table>
<thead><tr><th>가짜 개편일 2010-12-06</th><th>전 4주</th><th>후 4주</th><th>변화</th></tr></thead>
<tbody>
<tr><td>주문당 금액</td><td>587파운드</td><td>786파운드</td><td>+33.9%</td></tr>
<tr><td>비회원 주문 비중</td><td>5.7%</td><td>12.0%</td><td></td></tr>
<tr><td>비회원 비중을 전 4주와 같게 맞춘 주문당 금액</td><td>587파운드</td><td></td><td>+16.0%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 구성의 몫이 가장 컸던 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>. 셋째 행은 후 4주의 회원과 비회원 주문당 금액을 전 4주의 비중으로 가중한 값의 변화입니다.</p>
<p>비회원 주문은 회원 주문보다 주문당 금액이 2.2배 큽니다. 비회원 주문의 비중은 4주 단위로 4.3%에서 14.4%까지 움직였고, 비중이 오른 기간에는 누구의 행동도 바뀌지 않았는데 주문당 금액이 오릅니다. 88개 전체로 보면 구성의 몫은 절대값 중앙값 0.8%p로 작았고, 구성을 맞췄을 때 방향이 바뀐 날짜는 5.7%였습니다. 구성 차이가 방향을 뒤집는 경우는 <a href="https://data-ganeum.com/columns/simpsons-paradox/">23편</a>에서 다뤘습니다.</p>
<blockquote><p><strong>인당, 건당 지표의 전후 차이는 두 기간의 고객 구성이 같은지 확인한 뒤 읽습니다.</strong></p></blockquote>

## 평균으로의 회귀

<div class="table-scroll">
<table>
<thead><tr><th>가짜 개편일 직전 4주의 변화</th><th>날짜 수</th><th>그 뒤 4주의 변화 평균</th><th>매출이 오른 날짜</th></tr></thead>
<tbody>
<tr><td>하위 20% (평균 −25.6%)</td><td>18개</td><td>+16.1%</td><td>72.2%</td></tr>
<tr><td>상위 20% (평균 +46.3%)</td><td>18개</td><td>−11.1%</td><td>33.3%</td></tr>
<tr><td>전체</td><td>88개</td><td>+7.5%</td><td>58.0%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 직전 4주의 변화에 따라 나눈 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>의 그 뒤 변화. 직전 변화와 그 뒤 변화의 상관계수는 −0.32입니다.</p>
<p>개편은 대개 지표가 나빠졌을 때 결정됩니다. 유난히 낮았던 기간 뒤에는 아무것도 하지 않아도 평소 수준으로 돌아오는 경우가 많고, 이 현상이 <a class="term" href="#term-rtm" data-tip="평균으로의 회귀(regression to the mean): 유난히 높거나 낮았던 값 뒤에는 평소 수준에 가까운 값이 나오기 쉬운 현상.">평균으로의 회귀</a>입니다. 하락 직후에 넣은 개편은 효과가 없어도 성공으로 기록되고, 급등 직후에 넣은 개편은 실패로 기록됩니다.</p>
<blockquote><p><strong>지표가 크게 움직인 직후에 한 개편의 전후 차이에는 평소 수준으로 돌아오는 몫이 섞여 있습니다.</strong></p></blockquote>

## 덜 찬 관찰 창

<div class="table-scroll">
<table>
<thead><tr><th>신규 고객의 30일 안 재구매율</th><th>전 4주 고객</th><th>후 4주 고객</th><th>차이</th></tr></thead>
<tbody>
<tr><td>개편 4주 뒤에 집계한 값</td><td>18.0%</td><td>8.8%</td><td>−9.2%p</td></tr>
<tr><td>30일 창이 다 찬 뒤의 값</td><td>18.0%</td><td>18.6%</td><td>+0.6%p</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 6. <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a> 71개의 평균. 신규 고객은 그 4주에 처음 구매한 회원이고, 구매 한 번은 구매 일자 하루입니다.</p>
<p>개편 4주 뒤에 집계하면 후 4주에 들어온 고객은 관찰한 날이 0일에서 28일뿐이라 30일 창이 차지 않았습니다. 집계일 기준으로는 71개 날짜 모두에서 후 4주가 낮았습니다. 재구매율, 리텐션, LTV처럼 기간이 필요한 지표는 후 기간의 창이 다 찰 때까지 비교하지 않습니다. 같은 문제를 <a href="https://data-ganeum.com/columns/repurchase-rate/">17편</a>과 <a href="https://data-ganeum.com/columns/retention-definitions/">10편</a>에서 다뤘습니다.</p>
<blockquote><p><strong>기간이 필요한 지표는 전후 두 집단의 <a class="term" href="#term-window" data-tip="관찰 창(observation window): 한 고객의 지표를 세는 기간. 창이 다 차지 않은 고객은 아직 셀 수 없다.">관찰 창</a>이 모두 찬 뒤에 비교합니다.</strong></p></blockquote>

## 전후 차이를 읽기 전의 확인 항목

<div class="table-scroll">
<table>
<thead><tr><th>원인</th><th>확인하는 법</th></tr></thead>
<tbody>
<tr><td>평소의 변동</td><td>변경이 없던 날짜 여러 개로 같은 <a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>를 해서 분포를 만들고, 실제 차이가 그 분포의 어디에 있는지 본다</td></tr>
<tr><td><a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>과 추세</td><td>전년 같은 기간의 변화, 또는 개편이 적용되지 않은 국가나 플랫폼의 같은 기간 변화와 나란히 놓는다</td></tr>
<tr><td>영업일 수</td><td>전후 기간의 영업일 수와 요일 구성을 세고, 다르면 하루 단위 값으로 바꾼다</td></tr>
<tr><td>고객 구성</td><td>신규와 기존, 유입 경로, 국가의 비중을 전후로 비교한다</td></tr>
<tr><td><a class="term" href="#term-rtm" data-tip="평균으로의 회귀(regression to the mean): 유난히 높거나 낮았던 값 뒤에는 평소 수준에 가까운 값이 나오기 쉬운 현상.">평균으로의 회귀</a></td><td>개편 직전 기간이 그 앞 기간보다 얼마나 움직였는지 본다</td></tr>
<tr><td>덜 찬 <a class="term" href="#term-window" data-tip="관찰 창(observation window): 한 고객의 지표를 세는 기간. 창이 다 차지 않은 고객은 아직 셀 수 없다.">관찰 창</a></td><td>지표의 관찰 기간과 집계일을 적고, 후 기간 고객의 창이 찼는지 확인한다</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 7. 전후 차이를 개편의 효과로 읽기 전에 확인할 여섯 항목.</p>
<p>여섯 항목을 다 확인해도 <a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>는 같은 기간에 일어난 다른 일을 가려내지 못합니다. 개편의 효과를 재는 방법은 일부 사용자에게만 적용하고 나머지와 비교하는 실험이며, 실험을 설계하는 순서는 <a href="https://data-ganeum.com/columns/ab-test-design-hub/">14편</a>에 있습니다.</p>
<blockquote><p><strong><a class="term" href="#term-prepost" data-tip="전후 비교(before-after comparison): 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법. 같은 기간의 다른 변화를 가려내지 못한다.">전후 비교</a>는 효과의 크기를 재는 방법이 아니라 이상이 있는지 살피는 방법입니다.</strong></p></blockquote>

## 나가며

<ol>
<li>변경이 없던 날짜 88개의 전후 4주 매출은 절대값 중앙값으로 10.3% 달랐고, 11개 날짜에서 12% 넘게 떨어졌습니다.</li>
<li><a class="term" href="#term-season" data-tip="계절성(seasonality): 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림.">계절</a>은 9~11월 날짜의 변화를 평균 +31.7%로, 직전 하락은 그 뒤 변화를 평균 +16.1%로 만들었습니다. 덜 찬 <a class="term" href="#term-window" data-tip="관찰 창(observation window): 한 고객의 지표를 세는 기간. 창이 다 차지 않은 고객은 아직 셀 수 없다.">관찰 창</a>은 30일 재구매율을 9.2%p 낮게 보이게 했습니다.</li>
<li>전후 차이는 변경이 없던 날짜의 분포와 견주고, 효과의 크기는 실험으로 잽니다.</li>
</ol>

## 용어

<ul>
<li id="term-prepost"><strong>전후 비교(before-after comparison)</strong>: 변경 전 기간과 변경 후 기간의 지표를 비교하는 방법입니다. 같은 기간에 일어난 다른 변화를 가려내지 못합니다.</li>
<li id="term-placebo"><strong>가짜 개편일(placebo date)</strong>: 실제로는 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법입니다. 방법 자체가 만드는 차이의 크기를 잽니다.</li>
<li id="term-season"><strong>계절성(seasonality)</strong>: 해마다, 주마다 같은 시기에 되풀이되는 지표의 오르내림입니다.</li>
<li id="term-rtm"><strong>평균으로의 회귀(regression to the mean)</strong>: 유난히 높거나 낮았던 값 뒤에는 평소 수준에 가까운 값이 나오기 쉬운 현상입니다.</li>
<li id="term-window"><strong>관찰 창(observation window)</strong>: 한 고객의 지표를 세는 기간입니다. 창이 다 차지 않은 고객은 아직 셀 수 없습니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Barnett, A. G., van der Pols, J. C., &amp; Dobson, A. J. (2005). Regression to the mean: what it is and how to deal with it. <em>International Journal of Epidemiology</em>, 34(1), 215–220.</li>
<li id="ref-3">Kohavi, R., Tang, D., &amp; Xu, Y. (2020). <em>Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing</em>. Cambridge University Press.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 주문 한 건은 송장 한 건입니다. <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a>은 2010년 3월 1일부터 2011년 10월 31일까지의 월요일 88개이고, 전후 기간은 그날 앞 28일과 그날부터 28일입니다. 이 기간에 쇼핑몰에 실제로 어떤 변경이 있었는지는 데이터에 없어 변경이 없었다고 가정했습니다. 그림 2의 전년 대비는 2011년 3월 이후 날짜 35개를 52주 전 날짜의 변화로 나눈 값입니다. 그림 5의 직전 변화는 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a> 앞 28일을 그 앞 28일과 비교한 값입니다. 그림 6은 첫 구매일이 전후 기간에 든 회원을 대상으로 했고, 집계일은 <a class="term" href="#term-placebo" data-tip="가짜 개편일(placebo date): 아무 변경도 없던 날짜를 변경일인 것처럼 놓고 같은 분석을 해 보는 방법. 방법 자체가 만드는 차이의 크기를 잰다.">가짜 개편일</a> 28일 뒤이며, 2010년 6월 7일부터 2011년 10월 10일까지의 71개 날짜를 썼습니다. 데이터 끝이 2011년 12월 9일이라, 후 기간 고객의 30일 창이 그 전에 다 차는 날짜는 2011년 10월 10일까지입니다. 서두의 회의는 가상 예시입니다. 코드 실행 환경은 Python 3.12, pandas 3.1.1, numpy 2.5.5, openpyxl 3.1.5입니다.</p>
