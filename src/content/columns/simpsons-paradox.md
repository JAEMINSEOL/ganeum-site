---
title: "세그먼트를 나누면 결론이 뒤집히는 경우"
description: "심슨의 역설과 비교 불가능한 축"
date: 2026-12-15T00:00:00+09:00
tags: ["심슨의 역설", "세그먼트", "구성비", "지표 비교"]
draft: false
---
<blockquote><p><strong>첫 주문의 89.9%가 100파운드 이상이고 재주문은 87.7%입니다. 주문을 품목 수로 세 구간으로 나누면 세 구간 모두에서 재주문이 더 높습니다. 두 결과는 같은 주문에서 나온 맞는 숫자이고, 어느 쪽을 결론으로 쓸지는 나눈 축이 무엇인지가 정합니다.</strong></p></blockquote>

## 들어가며

<p>주간 보고에 첫 주문이 재주문보다 크다는 문장이 올라갑니다. 근거는 100파운드 이상 주문 비율이 첫 주문 89.9%, 재주문 87.7%라는 숫자입니다. 다음 주에 누군가 주문을 품목 수별로 나눈 표를 붙입니다. 세 구간 어디에서도 첫 주문이 높지 않습니다. 보고가 틀렸다는 말이 나오지만 두 표 모두 계산은 맞습니다.</p>
<p>영국 온라인 소매점의 주문 37,576건에서 전체와 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>의 방향이 반대로 나오는 비교를 찾았습니다. 조건을 맞춘 비교 748개 가운데 9개가 그랬습니다. 그중 두 개를 골라 뒤집힘이 생기는 이유를 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 풀고, 나눈 축의 종류에 따라 전체와 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 중 어느 쪽을 결론으로 삼는지 정리했습니다.</p>

## 전체와 세그먼트의 방향이 반대인 표

<p>회원의 주문을 그 회원이 처음 주문한 날의 주문(첫 주문)과 그 뒤의 주문(재주문)으로 나눴습니다. 주문액이 100파운드 이상인 주문의 비율은 첫 주문이 2.2%p 높습니다. 같은 주문을 품목 종류 수로 세 구간으로 나누면 세 구간 모두 재주문이 높고, 그중 두 구간은 차이의 신뢰구간이 0을 포함하지 않습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>주문의 품목 종류 수</th><th>재주문</th><th>첫 주문</th><th>차이 (첫 주문 − 재주문)</th><th>95% 신뢰구간</th></tr></thead>
<tbody>
<tr><td>전체</td><td>87.7% (28,543건)</td><td>89.9% (6,136건)</td><td>+2.2%p</td><td>[+1.4, +3.0]</td></tr>
<tr><td>1~5가지</td><td>55.5% (6,694건)</td><td>51.9% (972건)</td><td>−3.7%p</td><td>[−7.0, −0.3]</td></tr>
<tr><td>6~20가지</td><td>96.0% (11,810건)</td><td>94.9% (2,543건)</td><td>−1.1%p</td><td>[−2.0, −0.2]</td></tr>
<tr><td>21가지 이상</td><td>99.5% (10,039건)</td><td>99.2% (2,621건)</td><td>−0.3%p</td><td>[−0.6, +0.1]</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 1. 100파운드 이상 주문의 비율. 2010년 1월부터 2011년 11월까지 회원 주문 34,679건(송장 기준, 취소 제외). 신뢰구간은 두 비율 차이의 정규 근사입니다.</p>
<p>전체에서 앞서는 쪽이 모든 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>에서 뒤지는 현상을 <a class="term" href="#term-simpson" data-tip="심슨의 역설(Simpson's paradox): 전체에서 나타난 방향이 세그먼트로 나누면 모든 세그먼트에서 반대로 나타나는 현상.">심슨의 역설</a>이라고 부릅니다. 계산 실수나 표본 부족으로 생기는 일이 아닙니다. 전체 행의 차이도, 위 두 구간의 차이도 신뢰구간이 0을 벗어나 있습니다.</p>
<blockquote><p><strong>전체에서는 첫 주문이 2.2%p 높고, 품목 수로 나눈 세 구간에서는 모두 재주문이 높습니다. 두 결과가 함께 성립하는 현상이 <a class="term" href="#term-simpson" data-tip="심슨의 역설(Simpson's paradox): 전체에서 나타난 방향이 세그먼트로 나누면 모든 세그먼트에서 반대로 나타나는 현상.">심슨의 역설</a>입니다.</strong></p></blockquote>

## 뒤집힘을 만드는 구성비

<p>전체 비율은 구간별 비율을 구간의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 <a class="term" href="#term-weighted" data-tip="가중 평균(weighted average): 값마다 비중을 곱해 더한 평균. 전체 비율은 세그먼트별 비율을 구성비로 가중 평균한 값.">가중 평균</a>한 값입니다. 구간별 비율이 비슷해도 두 그룹의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 다르면 전체 비율은 달라집니다. 이 데이터에서 100파운드 이상 비율은 품목 1~5가지 주문이 50%대, 21가지 이상 주문이 99%대로 구간 사이의 차이가 매우 큽니다. 그리고 첫 주문은 21가지 이상 주문의 비중이 42.7%로 재주문의 35.2%보다 높습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>주문의 품목 종류 수</th><th>구간의 100파운드 이상 비율 (재주문, 첫 주문)</th><th>재주문의 구성비</th><th>첫 주문의 구성비</th></tr></thead>
<tbody>
<tr><td>1~5가지</td><td>55.5%, 51.9%</td><td>23.5%</td><td>15.8%</td></tr>
<tr><td>6~20가지</td><td>96.0%, 94.9%</td><td>41.4%</td><td>41.4%</td></tr>
<tr><td>21가지 이상</td><td>99.5%, 99.2%</td><td>35.2%</td><td>42.7%</td></tr>
<tr><td>전체 (<a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 <a class="term" href="#term-weighted" data-tip="가중 평균(weighted average): 값마다 비중을 곱해 더한 평균. 전체 비율은 세그먼트별 비율을 구성비로 가중 평균한 값.">가중 평균</a>)</td><td>87.7%, 89.9%</td><td>100%</td><td>100%</td></tr>
<tr><td>첫 주문을 재주문의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 다시 가중</td><td>87.7%, 86.3%</td><td colspan="2"><a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 같게 맞추면 첫 주문이 1.4%p 낮음</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 구간별 비율과 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>. 마지막 행은 첫 주문의 구간별 비율에 재주문의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 곱해 더한 값입니다.</p>
<p>첫 주문은 비율이 낮은 구간(1~5가지)에 적게, 비율이 높은 구간(21가지 이상)에 많이 들어 있습니다. 구간마다 조금씩 뒤지는데도 전체에서 앞서는 것은 이 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 때문입니다. 첫 주문의 구간별 비율을 재주문의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 다시 가중하면 86.3%가 되어 재주문보다 1.4%p 낮습니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
d = d[~d.Invoice.astype(str).str.startswith("C") & (d.Quantity > 0) & (d.Price > 0)].copy()   # 취소, 음수 수량, 단가 0 제외
d["amt"] = d.Quantity * d.Price
inv = d.groupby("Invoice", as_index=False).agg(                                              # 송장 한 건 = 주문 한 건
    ts=("InvoiceDate", "min"), amt=("amt", "sum"), lines=("StockCode", "nunique"), cid=("Customer ID", "first"))
inv = inv[(inv.ts >= "2010-01-01") & (inv.ts < "2011-12-01")].copy()
first = inv.dropna(subset=["cid"]).groupby("cid").ts.min()
inv["ctype"] = np.where(inv.cid.isna(), "비회원", np.where((inv.ts - inv.cid.map(first)).dt.days > 0, "재주문", "첫 주문"))
inv["size"] = pd.cut(inv.lines, [0, 5, 20, 1e9], labels=["1~5가지", "6~20가지", "21가지 이상"])
inv["big"] = inv.amt >= 100
print(f"주문 {len(inv):,}건")

old, new = inv[inv.ctype == "재주문"], inv[inv.ctype == "첫 주문"]
print(f"100파운드 이상 주문 비율: 재주문 {old.big.mean()*100:.1f}% ({len(old):,}건), 첫 주문 {new.big.mean()*100:.1f}% ({len(new):,}건), 차이 {(new.big.mean() - old.big.mean())*100:+.1f}%p")
for s in inv["size"].cat.categories:
    a, b = old[old["size"] == s], new[new["size"] == s]
    print(f"  품목 {s}: 재주문 {a.big.mean()*100:.1f}% (구성비 {len(a)/len(old)*100:.1f}%), 첫 주문 {b.big.mean()*100:.1f}% (구성비 {len(b)/len(new)*100:.1f}%), 차이 {(b.big.mean() - a.big.mean())*100:+.1f}%p")
mix_old = old["size"].value_counts(normalize=True)
adj = sum(mix_old[s] * new[new["size"] == s].big.mean() for s in mix_old.index)       # 첫 주문의 구간별 비율을 재주문의 구성비로 가중
print(f"첫 주문을 재주문의 구성비로 다시 가중한 비율 {adj*100:.1f}% (재주문 {old.big.mean()*100:.1f}% 대비 {(adj - old.big.mean())*100:+.1f}%p)")

inv["weekday"] = inv.ts.dt.weekday.map(dict(enumerate("월화수목금토일")))
inv["member"] = np.where(inv.cid.notna(), "회원", "비회원")
fri, thu = inv[inv.weekday == "금"], inv[inv.weekday == "목"]
print(f"주문당 품목 종류 수: 금 {fri.lines.mean():.2f} ({len(fri):,}건), 목 {thu.lines.mean():.2f} ({len(thu):,}건), 목이 {(thu.lines.mean()/fri.lines.mean() - 1)*100:+.1f}%")
for s in ("회원", "비회원"):
    a, b = fri[fri.member == s], thu[thu.member == s]
    print(f"  {s}: 금 {a.lines.mean():.2f} (구성비 {len(a)/len(fri)*100:.1f}%), 목 {b.lines.mean():.2f} (구성비 {len(b)/len(thu)*100:.1f}%), 목이 {(b.lines.mean()/a.lines.mean() - 1)*100:+.1f}%")
w = (fri.member == "비회원").mean()
adj = w * thu[thu.member == "비회원"].lines.mean() + (1 - w) * thu[thu.member == "회원"].lines.mean()
print(f"목요일을 금요일의 구성비로 다시 가중한 평균 {adj:.2f} (금요일 대비 {(adj/fri.lines.mean() - 1)*100:+.1f}%)")
# 주문 37,576건
# 100파운드 이상 주문 비율: 재주문 87.7% (28,543건), 첫 주문 89.9% (6,136건), 차이 +2.2%p
#   품목 1~5가지: 재주문 55.5% (구성비 23.5%), 첫 주문 51.9% (구성비 15.8%), 차이 -3.7%p
#   품목 6~20가지: 재주문 96.0% (구성비 41.4%), 첫 주문 94.9% (구성비 41.4%), 차이 -1.1%p
#   품목 21가지 이상: 재주문 99.5% (구성비 35.2%), 첫 주문 99.2% (구성비 42.7%), 차이 -0.3%p
# 첫 주문을 재주문의 구성비로 다시 가중한 비율 86.3% (재주문 87.7% 대비 -1.4%p)
# 주문당 품목 종류 수: 금 23.56 (5,706건), 목 22.53 (7,727건), 목이 -4.4%
#   회원: 금 18.93 (구성비 88.1%), 목 19.86 (구성비 93.8%), 목이 +4.9%
#   비회원: 금 57.81 (구성비 11.9%), 목 62.92 (구성비 6.2%), 목이 +8.8%
# 목요일을 금요일의 구성비로 다시 가중한 평균 25.00 (금요일 대비 +6.1%)
```

</details>
<blockquote><p><strong>전체 숫자는 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>별 숫자를 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 <a class="term" href="#term-weighted" data-tip="가중 평균(weighted average): 값마다 비중을 곱해 더한 평균. 전체 비율은 세그먼트별 비율을 구성비로 가중 평균한 값.">가중 평균</a>한 값입니다. <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 사이의 차이가 크고 두 그룹의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 다르면 전체의 방향은 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>의 방향과 반대가 될 수 있습니다.</strong></p></blockquote>

## 결과와 함께 정해지는 축: 품목 수 구간

<p><a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 맞춘 86.3%가 올바른 비교이고 89.9%는 착시라고 결론 내리기 쉽습니다. 이 사례에서는 그렇지 않습니다. 주문의 품목 수는 주문액과 같은 순간에 정해지는 값입니다. 첫 주문에서 품목을 평균 23.7가지 담고 재주문에서 20.2가지 담는다는 사실은 걷어 내야 할 방해 요인이 아니라, 첫 주문이 큰 이유 그 자체입니다.</p>
<p>질문에 따라 답이 갈립니다. 첫 주문이 재주문보다 큰 주문인지 묻는다면 전체 숫자가 답이고, 첫 주문 쪽이 2.2%p 높습니다. 같은 가짓수를 담은 주문끼리 견주어 어느 쪽이 금액이 큰지 묻는다면 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>별 숫자가 답이고, 재주문 쪽이 높습니다. 보고서에는 어느 질문에 답한 숫자인지를 함께 적습니다.</p>
<blockquote><p><strong>비교하는 결과와 함께 정해지는 값으로 나눈 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>는 차이가 생기는 경로를 보여 줍니다. 이런 축으로 나눈 숫자로 전체 결론을 뒤집지 않습니다.</strong></p></blockquote>

## 먼저 정해진 축: 회원 여부와 요일 비교

<p>반대로 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 쪽을 결론으로 삼아야 하는 사례도 같은 데이터에 있습니다. 금요일 주문과 목요일 주문의 품목 종류 수를 비교하면 전체로는 목요일이 4.4% 적습니다. 회원 주문만 보면 목요일이 4.9% 많고, 비회원 주문만 봐도 8.8% 많습니다.</p>
<figure>
<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="금요일과 목요일의 주문당 품목 수, 회원과 비회원과 전체" style="max-width:100%;height:auto">
<g stroke="currentColor" stroke-width="1">
<line x1="110" y1="240" x2="560" y2="240"/>
<line x1="110" y1="30" x2="110" y2="240"/>
<line x1="110" y1="150" x2="560" y2="150" stroke-dasharray="2 5"/>
<line x1="110" y1="60" x2="560" y2="60" stroke-dasharray="2 5"/>
</g>
<g stroke="currentColor" fill="none">
<line x1="220" y1="66.6" x2="450" y2="51.2" stroke-width="1.2"/>
<line x1="220" y1="183.2" x2="450" y2="180.4" stroke-width="1.2"/>
<line x1="220" y1="169.3" x2="450" y2="172.4" stroke-width="3"/>
<circle cx="220" cy="66.6" r="4"/><circle cx="450" cy="51.2" r="4"/>
<circle cx="220" cy="183.2" r="4"/><circle cx="450" cy="180.4" r="4"/>
</g>
<g fill="currentColor"><circle cx="220" cy="169.3" r="5"/><circle cx="450" cy="172.4" r="5"/></g>
<g font-size="13" fill="currentColor">
<text x="102" y="244" text-anchor="end">0</text>
<text x="102" y="154" text-anchor="end">30</text>
<text x="102" y="64" text-anchor="end">60</text>
<text x="220" y="262" text-anchor="middle">금요일</text>
<text x="450" y="262" text-anchor="middle">목요일</text>
<text x="335" y="284" text-anchor="middle">주문당 품목 종류 수 (평균)</text>
<text x="210" y="86" text-anchor="end">비회원 57.8</text>
<text x="460" y="48">62.9 (+8.8%)</text>
<text x="210" y="162" text-anchor="end">전체 23.6</text>
<text x="460" y="166">22.5 (−4.4%)</text>
<text x="210" y="200" text-anchor="end">회원 18.9</text>
<text x="460" y="198">19.9 (+4.9%)</text>
</g>
</svg>
<figcaption>그림 3. 금요일과 목요일의 주문당 품목 종류 수. 가는 선은 회원과 비회원, 굵은 선은 전체입니다. 두 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>는 오르고 전체는 내려갑니다.</figcaption>
</figure>
<div class="table-scroll">
<table>
<thead><tr><th></th><th>금요일</th><th>목요일</th><th>차이 (목 − 금)</th><th>95% 신뢰구간</th></tr></thead>
<tbody>
<tr><td>전체</td><td>23.56가지 (5,706건)</td><td>22.53가지 (7,727건)</td><td>−1.04 (−4.4%)</td><td>[−2.38, +0.31]</td></tr>
<tr><td>회원</td><td>18.93가지 (<a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 88.1%)</td><td>19.86가지 (<a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 93.8%)</td><td>+0.93 (+4.9%)</td><td>[+0.22, +1.65]</td></tr>
<tr><td>비회원</td><td>57.81가지 (<a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 11.9%)</td><td>62.92가지 (<a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 6.2%)</td><td>+5.11 (+8.8%)</td><td>[−7.30, +17.53]</td></tr>
<tr><td>목요일을 금요일의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>로 다시 가중</td><td>23.56가지</td><td>25.00가지</td><td>+6.1%</td><td></td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 요일별 주문당 품목 종류 수와 회원 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>. 신뢰구간은 Welch 방법이고, 회원 행만 0을 포함하지 않습니다.</p>
<p>비회원 주문은 회원 주문보다 품목이 전체 기간으로 3.4배, 금요일과 목요일에도 약 3배 많은데, 금요일에는 비회원 주문의 비중이 11.9%이고 목요일에는 6.2%입니다. 금요일의 전체 평균이 높은 것은 큰 주문을 하는 비회원이 금요일에 많이 섞였기 때문입니다. 회원인지 아닌지는 주문하기 전에 정해져 있고 요일이 바꾸는 값이 아니므로, 여기서는 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 맞춘 비교가 요일의 차이를 봅니다.</p>
<p>이 사례의 근거는 앞 사례보다 약합니다. 전체 차이와 비회원 차이는 신뢰구간이 0을 포함하고, 회원 차이만 0을 벗어납니다. 쓸 수 있는 결론은 회원 주문은 목요일이 금요일보다 품목이 많다는 데까지입니다.</p>
<blockquote><p><strong>비교 대상보다 먼저 정해진 속성으로 나눈 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>에서 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 다르면, <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>별 숫자나 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 맞춘 숫자가 결론이 됩니다. 요일 비교에서 회원 여부가 그런 축입니다.</strong></p></blockquote>

## 축의 세 종류와 뒤집힘의 빈도

<p><a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>를 나누는 축은 비교 대상과의 관계에 따라 셋으로 나뉘고, 종류마다 읽는 법이 다릅니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>축의 종류</th><th>예</th><th>결론으로 쓰는 숫자</th></tr></thead>
<tbody>
<tr><td>비교 대상보다 먼저 정해진 속성</td><td>국가, 회원 여부, 가입 시기, 기기</td><td><a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>별 숫자. 두 그룹의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 표를 함께 싣는다</td></tr>
<tr><td>비교하는 결과와 함께, 또는 그 뒤에 정해지는 값</td><td>주문의 품목 수 구간, 구매 횟수 구간, 한 달 뒤 활성 여부</td><td>전체 숫자. <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>는 차이가 생긴 경로를 설명하는 데만 쓴다</td></tr>
<tr><td>그룹마다 기준이 다른 값</td><td>그룹 안에서 매긴 상위 20%, 운영체제별로 따로 매긴 기기 등급</td><td>같은 이름의 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>끼리 비교하지 않는다</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 축의 종류와 읽는 법.</p>
<p>셋째 줄이 비교 불가능한 축입니다. 상위 20% 고객을 기간마다 따로 뽑으면 두 기간의 상위 20%는 다른 기준으로 고른 사람들입니다. 이름이 같아도 같은 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>가 아니므로 나란히 놓지 않습니다.</p>
<p>뒤집힘은 흔하지 않습니다. 이 데이터에서 요일, 연도, 반기, 시간대, 회원 여부, 주문 유형, 품목 수 구간을 서로 엮은 비교 748개 가운데 전체와 모든 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>의 방향이 반대인 것은 9개(1.2%)였습니다. 방향까지 뒤집히지 않더라도 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 다르면 전체 차이의 크기는 달라집니다. 무작위로 배정한 실험에서는 두 그룹의 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 같아지므로 이 문제가 거의 생기지 않고, 기간이나 요일이나 고객군처럼 배정하지 않은 그룹을 비교할 때 생깁니다.</p>
<p><a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 표를 받으면 숫자보다 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>를 먼저 봅니다. <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 비슷하면 전체와 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>는 같은 방향입니다. <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>가 다르면 그 축이 그림 5의 어느 줄인지 정한 뒤 읽습니다. 유의한 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>만 골라 보고할 때 생기는 다른 문제는 <a href="https://data-ganeum.com/columns/multiple-comparisons/">5편</a>에서, 분모가 달라 생기는 착시는 <a href="https://data-ganeum.com/columns/per-capita-denominator/">12편</a>에서 다뤘습니다.</p>
<blockquote><p><strong><a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a> 표는 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>부터 읽고, 나눈 축이 먼저 정해진 속성인지, 결과와 함께 정해지는 값인지, 그룹마다 기준이 다른 값인지에 따라 결론으로 쓸 숫자를 정합니다.</strong></p></blockquote>

## 나가며

<ol>
<li>전체에서 앞서는 쪽이 모든 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>에서 뒤질 수 있습니다. 첫 주문은 100파운드 이상 비율이 전체에서 2.2%p 높고, 품목 수로 나눈 세 구간에서는 모두 낮습니다. 원인은 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a>입니다.</li>
<li>어느 쪽이 결론인지는 축이 정합니다. 결과와 함께 정해지는 품목 수 구간으로 나눴을 때는 전체가 결론이고, 먼저 정해진 회원 여부로 나눴을 때는 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>가 결론입니다.</li>
<li>방향이 뒤집히는 비교는 748개 중 9개였습니다. 배정하지 않은 그룹을 비교할 때는 <a class="term" href="#term-mix" data-tip="구성비(mix): 한 그룹 안에서 각 세그먼트가 차지하는 비중. 두 그룹의 구성비가 다르면 전체 차이에 구성비 차이가 섞인다.">구성비</a> 표를 함께 싣고, 그룹마다 기준이 다른 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>는 비교하지 않습니다.</li>
</ol>

## 용어

<ul>
<li id="term-simpson"><strong>심슨의 역설(Simpson's paradox)</strong>: 전체에서 나타난 방향이 세그먼트로 나누면 모든 세그먼트에서 반대로 나타나는 현상입니다. 두 그룹의 구성비가 다를 때 생깁니다.</li>
<li id="term-segment"><strong>세그먼트(segment)</strong>: 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단입니다.</li>
<li id="term-mix"><strong>구성비(mix)</strong>: 한 그룹 안에서 각 세그먼트가 차지하는 비중입니다. 두 그룹의 구성비가 다르면 전체 숫자의 차이에 구성비 차이가 섞입니다.</li>
<li id="term-weighted"><strong>가중 평균(weighted average)</strong>: 값마다 비중을 곱해 더한 평균입니다. 전체 비율은 세그먼트별 비율을 구성비로 가중 평균한 값입니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Simpson, E. H. (1951). The Interpretation of Interaction in Contingency Tables. <em>Journal of the Royal Statistical Society: Series B</em>, 13(2), 238–241.</li>
<li id="ref-3">Pearl, J. (2014). Comment: Understanding Simpson's Paradox. <em>The American Statistician</em>, 68(1), 8–13.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 주문 한 건은 송장 한 건입니다. 기간은 2010년 1월 1일부터 2011년 11월 30일까지이고 주문은 37,576건, 그중 회원 주문이 34,679건입니다. 첫 주문은 이 기간 안에서 그 회원이 처음 주문한 날의 주문이고 재주문은 그 뒤의 주문입니다. 기간이 시작되기 전에 주문한 적이 있는 회원의 2010년 첫 주문도 첫 주문으로 분류했습니다. 그림 1의 신뢰구간은 두 비율 차이의 정규 근사, 그림 4는 Welch 방법(95%)입니다. 비교 748개는 일곱 축의 값 두 개씩을 그룹으로, 나머지 축을 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>로 삼고 지표 다섯 개(평균 주문액, 주문액 중앙값, 100파운드와 300파운드 이상 비율, 평균 품목 수)를 적용한 조합 가운데 모든 <a class="term" href="#term-segment" data-tip="세그먼트(segment): 국가, 회원 여부처럼 한 가지 기준으로 나눈 부분 집단.">세그먼트</a>에 주문이 150건 이상인 것입니다. 서두의 주간 보고는 가상 예시입니다. 코드 실행 환경은 Python 3.12, pandas 3.1.1, numpy 2.5.5, scipy 1.18.1, openpyxl 3.1.5입니다.</p>
