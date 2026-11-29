---
title: "모델이 학습 데이터에만 맞을 때"
description: "과적합과 교차검증"
date: 2026-12-10T00:00:00+09:00
tags: ["머신러닝 기초", "과적합", "교차검증", "모델 평가"]
draft: false
---
<blockquote><p><strong>학습에 쓴 고객 1,561명을 100% 맞힌 모델이 처음 보는 고객 669명은 56.2%만 맞혔습니다. 모델의 성적은 학습에 쓰지 않은 데이터로 재야 하고, 그 점수도 데이터를 나누는 방법에 따라 51.1%에서 61.3%까지 움직입니다.</strong></p></blockquote>

## 들어가며

<p>모델 개발 보고서에 정확도 100%라고 적혀 있습니다. 실제 고객에게 적용한 첫 달의 적중률은 절반을 조금 넘습니다. 보고서의 숫자는 거짓이 아닙니다. 모델을 만들 때 쓴 고객을 그 모델이 얼마나 맞히는지 잰 숫자였습니다.</p>
<p><a href="https://data-ganeum.com/columns/supervised-unsupervised/">20편</a>의 재구매 예측 과제(신규 고객 2,230명, 첫 구매 뒤 180일 안 재구매 여부)를 <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>로 다시 풀었습니다. 나무의 깊이를 1부터 제한 없음까지 바꾸며 <a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>와 <a class="term" href="#term-test" data-tip="시험 데이터(test data): 학습에 쓰지 않고 떼어 두었다가 채점에만 쓰는 데이터.">시험 데이터</a>의 정확도를 쟀고, 데이터를 나누는 방법을 200번 바꿔 시험 점수가 얼마나 움직이는지 쟀습니다.</p>

## 학습 데이터 100%, 처음 보는 데이터 56.2%

<p><a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>는 피처에 대한 질문을 차례로 던져 고객을 나누는 모델입니다. 이 데이터로 학습한 나무는 첫 구매 품목이 두 가지 이상인지를 먼저 묻고, 그렇다면 구매한 달이 9월 이전인지를 묻습니다. 질문을 이어 가는 횟수가 깊이이고, 질문이 끝나는 마지막 칸이 잎입니다. 깊이를 제한하지 않으면 나무는 <a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>의 고객을 전부 맞힐 때까지 질문을 늘립니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>방법</th><th>학습 1,561명 정확도</th><th>시험 669명 정확도</th></tr></thead>
<tbody>
<tr><td><a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 고객을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a> (전부 재구매로 찍기)</td><td></td><td>50.8%</td></tr>
<tr><td>깊이 제한 없는 <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a> (잎 470개)</td><td>100.0%</td><td>56.2%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 1. 깊이 제한 없는 <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>의 학습 정확도와 시험 정확도. 데이터 끝은 2011년 12월 9일이고 고객 2,230명 모두 180일 창이 다 찼습니다.</p>
<p>제한 없는 나무는 잎이 470개입니다. 학습 고객 3.3명마다 잎이 하나씩 있으므로, 이 나무는 고객의 공통된 규칙을 찾았다기보다 고객 한 명 한 명을 외운 것에 가깝습니다. 외운 고객은 1,561명 전부 맞히지만 처음 보는 669명은 376명만 맞힙니다.</p>
<p><a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>에만 있는 우연한 무늬까지 규칙으로 배워서 새 데이터에서는 성적이 떨어지는 상태를 <a class="term" href="#term-overfit" data-tip="과적합(overfitting): 모델이 학습 데이터에만 있는 우연한 무늬까지 규칙으로 배워 새 데이터에서는 성적이 떨어지는 상태.">과적합</a>이라고 부릅니다. <a class="term" href="#term-overfit" data-tip="과적합(overfitting): 모델이 학습 데이터에만 있는 우연한 무늬까지 규칙으로 배워 새 데이터에서는 성적이 떨어지는 상태.">과적합</a>한 모델의 학습 정확도는 모델의 실력이 아니라 외운 양을 잽니다.</p>
<blockquote><p><strong><a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>의 정확도는 모델이 그 데이터를 얼마나 외웠는지를 잽니다. 깊이 제한 없는 나무는 학습 고객을 100% 맞히고 처음 보는 고객은 56.2% 맞혔습니다.</strong></p></blockquote>

## 깊이에 따라 벌어지는 두 점수

<p>깊이를 1부터 15까지 늘리면 학습 정확도는 53.7%에서 91.6%까지 계속 오릅니다. 시험 정확도는 깊이 2에서 57.8%에 닿은 뒤 55.2%와 58.9% 사이에 머뭅니다. 두 점수의 차이는 깊이 3에서 3.9%p, 깊이 10에서 20.9%p, 깊이 15에서 34.4%p입니다.</p>
<figure>
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="의사결정나무 깊이별 학습 정확도와 시험 정확도" style="max-width:100%;height:auto">
<g stroke="currentColor" stroke-width="1">
<line x1="60" y1="250" x2="600" y2="250"/>
<line x1="60" y1="30" x2="60" y2="250"/>
<line x1="60" y1="140" x2="600" y2="140" stroke-dasharray="2 5"/>
<line x1="60" y1="30" x2="600" y2="30" stroke-dasharray="2 5"/>
<line x1="60" y1="246.5" x2="600" y2="246.5" stroke-dasharray="6 4"/>
</g>
<polyline fill="none" stroke="currentColor" stroke-width="2.5" points="70.0,233.7 107.1,213.0 144.3,203.8 181.4,196.8 218.6,191.0 255.7,184.0 292.9,171.7 330.0,161.1 367.1,142.6 404.3,123.3 441.4,110.5 478.6,94.7 515.7,81.5 552.9,74.9 590.0,67.0"/>
<polyline fill="none" stroke="currentColor" stroke-width="1.2" points="70.0,237.2 107.1,215.7 144.3,220.5 181.4,217.0 218.6,211.7 255.7,218.8 292.9,210.8 330.0,222.7 367.1,217.0 404.3,215.7 441.4,227.1 478.6,224.0 515.7,218.8 552.9,219.2 590.0,218.3"/>
<g fill="currentColor"><circle cx="70.0" cy="237.2" r="3"/><circle cx="107.1" cy="215.7" r="3"/><circle cx="144.3" cy="220.5" r="3"/><circle cx="181.4" cy="217.0" r="3"/><circle cx="218.6" cy="211.7" r="3"/><circle cx="255.7" cy="218.8" r="3"/><circle cx="292.9" cy="210.8" r="3"/><circle cx="330.0" cy="222.7" r="3"/><circle cx="367.1" cy="217.0" r="3"/><circle cx="404.3" cy="215.7" r="3"/><circle cx="441.4" cy="227.1" r="3"/><circle cx="478.6" cy="224.0" r="3"/><circle cx="515.7" cy="218.8" r="3"/><circle cx="552.9" cy="219.2" r="3"/><circle cx="590.0" cy="218.3" r="3"/></g>
<g font-size="13" fill="currentColor">
<text x="52" y="254" text-anchor="end">50%</text>
<text x="52" y="144" text-anchor="end">75%</text>
<text x="52" y="34" text-anchor="end">100%</text>
<text x="70" y="270" text-anchor="middle">1</text>
<text x="218.6" y="270" text-anchor="middle">5</text>
<text x="404.3" y="270" text-anchor="middle">10</text>
<text x="590" y="270" text-anchor="middle">15</text>
<text x="330" y="292" text-anchor="middle">나무의 깊이</text>
<text x="585" y="56" text-anchor="end">학습 91.6%</text>
<text x="585" y="206" text-anchor="end">시험 57.2%</text>
<text x="330" y="241" text-anchor="middle">기준선 50.8%</text>
</g>
</svg>
<figcaption>그림 2. <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>의 깊이에 따른 정확도. 굵은 선은 학습 1,561명, 점이 찍힌 가는 선은 시험 669명, 아래 점선은 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 고객을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>입니다.</figcaption>
</figure>
<p>나무가 깊어질수록 학습 정확도는 내려가지 않고 오르기만 합니다. 질문을 늘리면 학습 고객을 더 잘게 나눌 수 있기 때문입니다. 시험 정확도는 어느 지점부터 오르지 않고, 그 뒤로 늘어난 학습 정확도는 전부 외운 몫입니다. 모델 보고서에 학습 정확도만 적혀 있으면 이 그림의 굵은 선만 본 것과 같습니다.</p>
<blockquote><p><strong>모델을 복잡하게 만들면 학습 정확도는 계속 오르고 시험 정확도는 멈춥니다. 깊이 15에서 두 점수의 차이는 34.4%p였습니다.</strong></p></blockquote>

## 한 번 나눈 시험 점수의 흔들림

<p>그림 2에서 시험 정확도가 가장 높은 깊이는 7(58.9%)이고 그다음이 5(58.7%)입니다. 두 깊이의 차이는 시험 고객 669명 중 한 명입니다. 깊이 7이 더 낫다고 말할 수 있는지는 시험 점수가 얼마나 흔들리는 숫자인지에 달려 있습니다.</p>
<p>모델을 깊이 3으로 고정하고, 학습과 시험을 나누는 무작위 분할만 200번 바꿨습니다. 같은 고객, 같은 모델인데 시험 정확도는 51.1%에서 61.3%까지 나왔습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>분할 200번의 시험 정확도</th><th>값</th></tr></thead>
<tbody>
<tr><td>최소</td><td>51.1%</td></tr>
<tr><td>하위 10%</td><td>54.7%</td></tr>
<tr><td>중앙값</td><td>57.2%</td></tr>
<tr><td>상위 10%</td><td>59.3%</td></tr>
<tr><td>최대</td><td>61.3%</td></tr>
<tr><td>표준편차</td><td>1.8%p</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 깊이 3 <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>를 7 대 3 무작위 분할 200가지로 평가한 시험 정확도.</p>
<p>분할에 따른 표준편차가 1.8%p이므로, 한 번의 분할에서 나온 0.1%p나 1%p 차이로 모델의 우열을 정할 수 없습니다. 시험 고객이 669명뿐이라 생기는 흔들림이고, 표본이 작을 때 비율의 구간이 넓어지는 것과 같은 현상입니다. 구간을 읽는 법은 <a href="https://data-ganeum.com/columns/ci-meaning/">16편</a>에 있습니다.</p>
<blockquote><p><strong>시험 점수는 데이터를 어떻게 나눴는지에 따라 움직입니다. 같은 모델의 시험 정확도가 분할 200번에서 51.1%부터 61.3%까지 나왔고, 표준편차는 1.8%p였습니다.</strong></p></blockquote>

## 교차검증: 여러 번 나눠 평균 낸 점수

<p><a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>은 흔들림을 줄이려고 나누기를 여러 번 하는 방법입니다. 5겹 <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>은 <a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>를 다섯 조각으로 나누고, 네 조각으로 학습해 남은 한 조각으로 채점하는 일을 조각을 바꿔 가며 다섯 번 합니다. 모든 고객이 한 번씩 채점에 쓰이고, 다섯 점수의 평균이 그 모델의 점수가 됩니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>깊이</th><th>겹 1</th><th>겹 2</th><th>겹 3</th><th>겹 4</th><th>겹 5</th><th>평균</th></tr></thead>
<tbody>
<tr><td>1</td><td>46.6%</td><td>57.1%</td><td>51.6%</td><td>55.8%</td><td>52.2%</td><td>52.7%</td></tr>
<tr><td>2</td><td>49.2%</td><td>58.0%</td><td>54.8%</td><td>57.1%</td><td>54.5%</td><td>54.7%</td></tr>
<tr><td>3</td><td>58.8%</td><td>59.9%</td><td>56.7%</td><td>58.3%</td><td>55.1%</td><td>57.8%</td></tr>
<tr><td>4</td><td>59.4%</td><td>59.3%</td><td>58.0%</td><td>59.6%</td><td>54.8%</td><td>58.2%</td></tr>
<tr><td>5</td><td>59.4%</td><td>55.1%</td><td>58.0%</td><td>58.0%</td><td>55.8%</td><td>57.3%</td></tr>
<tr><td>8</td><td>55.9%</td><td>53.2%</td><td>53.5%</td><td>59.9%</td><td>52.2%</td><td>55.0%</td></tr>
<tr><td>12</td><td>57.8%</td><td>55.1%</td><td>55.1%</td><td>57.1%</td><td>52.2%</td><td>55.5%</td></tr>
<tr><td>15</td><td>54.6%</td><td>51.6%</td><td>51.9%</td><td>57.4%</td><td>52.9%</td><td>53.7%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 학습 1,561명 안에서 한 5겹 <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>의 겹별 정확도와 평균. 깊이 1부터 15까지 가운데 여덟 개만 실었습니다.</p>
<p><a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a> 평균이 가장 높은 깊이는 4(58.2%)입니다. 깊이 제한 없는 나무는 53.0%로, 학습 정확도 100%와 달리 깊이 1과 비슷한 자리에 놓입니다. 표의 겹 4만 보면 깊이 8이 59.9%로 가장 높아서, 그 겹 하나로 골랐다면 다른 깊이를 택했을 것입니다.</p>
<p>깊이 4로 정한 나무를 학습 1,561명 전체로 다시 학습해 시험 669명에 적용하면 57.5%입니다. <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a> 점수 58.2%와 0.7%p 차이로, 그림 3의 흔들림 안에 있습니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.tree import DecisionTreeClassifier

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
d = d.dropna(subset=["Customer ID"]).copy()
d["cid"] = d["Customer ID"].astype(int)
d["day"] = d.InvoiceDate.dt.normalize()
d = d[~d.Invoice.astype(str).str.startswith("C") & (d.Quantity > 0) & (d.Price > 0)]   # 취소, 음수 수량, 단가 0 제외
d["amt"] = d.Quantity * d.Price
days = d.groupby(["cid", "day"], as_index=False).agg(                                   # 고객의 구매 일자 하루 = 구매 한 번
    amt=("amt", "sum"), items=("StockCode", "nunique"), qty=("Quantity", "sum"), country=("Country", "first"))
days = days.sort_values(["cid", "day"])
days["k"] = days.groupby("cid").cumcount() + 1
first = days[days.k == 1].set_index("cid")
coh = first[(first.day >= "2010-06-01") & (first.day <= "2011-05-31")]
later = days[days.cid.isin(coh.index)].merge(coh.day.rename("first"), left_on="cid", right_index=True)
later["gap"] = (later.day - later["first"]).dt.days
y = pd.Series(coh.index.isin(later[(later.gap > 0) & (later.gap <= 180)].cid).astype(int), index=coh.index)   # 180일 안 재구매
X = pd.DataFrame({"log_amt": np.log(coh.amt), "items": coh["items"], "log_qty": np.log(coh.qty),
                  "uk": (coh.country == "United Kingdom").astype(int),
                  "month": coh.day.dt.month, "weekday": coh.day.dt.weekday})
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=2026, stratify=y)
print(f"학습 {len(Xtr):,}명, 시험 {len(Xte):,}명, 기준선 {max(yte.mean(), 1 - yte.mean())*100:.1f}%")

tree = lambda depth: DecisionTreeClassifier(max_depth=depth, random_state=2026)
full = tree(None).fit(Xtr, ytr)
print(f"깊이 제한 없음: 잎 {full.get_n_leaves()}개 | 학습 {full.score(Xtr, ytr)*100:.1f}% | 시험 {full.score(Xte, yte)*100:.1f}%")
for depth in (1, 3, 5, 7, 10, 15):
    m = tree(depth).fit(Xtr, ytr)
    print(f"깊이 {depth:>2}: 학습 {m.score(Xtr, ytr)*100:.1f}% | 시험 {m.score(Xte, yte)*100:.1f}% | 차이 {(m.score(Xtr, ytr) - m.score(Xte, yte))*100:.1f}%p")

acc = []                                                         # 같은 모델(깊이 3), 나누는 방법만 200번 바꾸기
for seed in range(200):
    a, b, c, e = train_test_split(X, y, test_size=0.3, random_state=seed, stratify=y)
    acc.append(tree(3).fit(a, c).score(b, e) * 100)
print(f"분할 200번의 시험 정확도: 최소 {min(acc):.1f}%, 중앙값 {np.median(acc):.1f}%, 최대 {max(acc):.1f}%, 표준편차 {np.std(acc):.1f}%p")

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=2026)   # 학습 1,561명을 다섯 겹으로
means = {depth: cross_val_score(tree(depth), Xtr, ytr, cv=cv).mean() * 100 for depth in range(1, 16)}
best = max(means, key=means.get)
print(f"교차검증 평균이 가장 높은 깊이 {best} ({means[best]:.1f}%), 그 깊이의 시험 정확도 {tree(best).fit(Xtr, ytr).score(Xte, yte)*100:.1f}%")
print(f"깊이 제한 없는 나무의 교차검증 평균 {cross_val_score(tree(None), Xtr, ytr, cv=cv).mean()*100:.1f}%")
# 학습 1,561명, 시험 669명, 기준선 50.8%
# 깊이 제한 없음: 잎 470개 | 학습 100.0% | 시험 56.2%
# 깊이  1: 학습 53.7% | 시험 52.9% | 차이 0.8%p
# 깊이  3: 학습 60.5% | 시험 56.7% | 차이 3.9%p
# 깊이  5: 학습 63.4% | 시험 58.7% | 차이 4.7%p
# 깊이  7: 학습 67.8% | 시험 58.9% | 차이 8.9%p
# 깊이 10: 학습 78.8% | 시험 57.8% | 차이 20.9%p
# 깊이 15: 학습 91.6% | 시험 57.2% | 차이 34.4%p
# 분할 200번의 시험 정확도: 최소 51.1%, 중앙값 57.2%, 최대 61.3%, 표준편차 1.8%p
# 교차검증 평균이 가장 높은 깊이 4 (58.2%), 그 깊이의 시험 정확도 57.5%
# 깊이 제한 없는 나무의 교차검증 평균 53.0%
```

</details>
<blockquote><p><strong><a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>은 <a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>를 여러 겹으로 나눠 채점한 평균으로 모델을 고릅니다. 학습 정확도 100%인 나무의 <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a> 점수는 53.0%였고, <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>이 고른 깊이 4의 시험 정확도는 57.5%였습니다.</strong></p></blockquote>

## 깊이를 고른 데이터로 매긴 점수의 낙관

<p>그림 2에서 시험 정확도가 가장 높은 깊이 7을 골라 그 점수 58.9%를 성적으로 보고하면, 그 숫자는 실제보다 높게 나옵니다. 깊이 15개 가운데 그 <a class="term" href="#term-test" data-tip="시험 데이터(test data): 학습에 쓰지 않고 떼어 두었다가 채점에만 쓰는 데이터.">시험 데이터</a>에서 가장 운이 좋았던 하나를 골랐기 때문입니다.</p>
<p>크기를 재려고 데이터를 6 대 2 대 2로 나누는 일을 200번 했습니다. 60%로 학습하고, 20%에서 정확도가 가장 높은 깊이를 고르고, 고른 나무를 손대지 않은 나머지 20%로 채점했습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>어디서 잰 정확도인가</th><th>200번 평균</th></tr></thead>
<tbody>
<tr><td>깊이를 고르는 데 쓴 20%</td><td>58.4%</td></tr>
<tr><td>고르는 데 쓰지 않은 20%</td><td>56.6%</td></tr>
<tr><td>차이</td><td>1.8%p</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 깊이 1부터 15 가운데 하나를 고른 데이터에서의 정확도와, 고르는 데 쓰지 않은 데이터에서의 정확도. 6 대 2 대 2 무작위 분할 200번의 평균입니다.</p>
<p>고르는 데 쓴 데이터의 점수가 평균 1.8%p 높았고, 200번 가운데 71.0%에서 그쪽이 더 높았습니다. 후보가 15개일 때의 크기이고, 후보가 많을수록 차이는 커집니다. 지표를 여러 개 보고 가장 좋은 것을 고를 때 생기는 문제와 구조가 같으며, 그 문제는 <a href="https://data-ganeum.com/columns/multiple-comparisons/">5편</a>에서 다뤘습니다.</p>
<p>모델 성적을 받을 때 확인할 것은 세 가지입니다. 그 점수를 잰 데이터가 학습에 쓰였는지, 설정을 고르는 데 쓰였는지, 그리고 한 번 나눠 잰 점수인지 여러 번 나눠 평균 낸 점수인지입니다.</p>
<blockquote><p><strong>설정을 고르는 데 쓴 데이터의 점수는 낙관적입니다. 후보 15개 중 하나를 고른 데이터에서는 58.4%, 손대지 않은 데이터에서는 56.6%였습니다.</strong></p></blockquote>

## 나가며

<ol>
<li><a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터. 여기서 잰 정확도는 실력보다 높게 나온다.">학습 데이터</a>의 정확도는 외운 양을 잽니다. 깊이 제한 없는 나무는 학습 1,561명을 100% 맞히고 시험 669명은 56.2% 맞혔으며, 깊이를 늘릴수록 두 점수의 차이는 34.4%p까지 벌어졌습니다.</li>
<li>시험 점수도 흔들립니다. 같은 모델의 시험 정확도가 분할 200번에서 51.1%부터 61.3%까지 나왔습니다. <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>은 여러 번 나눠 평균을 내어 이 흔들림을 줄입니다.</li>
<li>설정을 고르는 데 쓴 데이터의 점수는 평균 1.8%p 높게 나옵니다. 최종 성적은 학습에도, 고르는 데도 쓰지 않은 데이터로 잽니다.</li>
</ol>

## 용어

<ul>
<li id="term-overfit"><strong>과적합(overfitting)</strong>: 모델이 학습 데이터에만 있는 우연한 무늬까지 규칙으로 배워, 새 데이터에서는 성적이 떨어지는 상태입니다.</li>
<li id="term-cv"><strong>교차검증(cross-validation)</strong>: 데이터를 여러 겹으로 나눠, 한 겹씩 돌아가며 채점에 쓰고 나머지로 학습한 뒤 점수를 평균 내는 방법입니다.</li>
<li id="term-train"><strong>학습 데이터(training data)</strong>: 모델이 규칙을 찾는 데 쓰는 데이터입니다. 이 데이터에서 잰 정확도는 모델의 실력보다 높게 나옵니다.</li>
<li id="term-test"><strong>시험 데이터(test data)</strong>: 학습에 쓰지 않고 떼어 두었다가 채점에만 쓰는 데이터입니다.</li>
<li id="term-tree"><strong>의사결정나무(decision tree)</strong>: 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델입니다. 질문을 이어 가는 횟수가 깊이입니다.</li>
<li id="term-baseline"><strong>기준선(baseline)</strong>: 아무것도 배우지 않은 가장 단순한 방법의 성적입니다. 이 글에서는 모든 고객을 더 많은 쪽으로 찍었을 때의 정확도입니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Pedregosa, F. 외 (2011). Scikit-learn: Machine Learning in Python. <em>Journal of Machine Learning Research</em>, 12, 2825–2830.</li>
<li id="ref-3">Hastie, T., Tibshirani, R., &amp; Friedman, J. (2009). <em>The Elements of Statistical Learning</em> (2nd ed.). Springer.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 고객 ID가 있는 행만 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 구매 한 번은 고객이 구매한 날짜 하루입니다. 고객은 2010년 6월 1일부터 2011년 5월 31일 사이에 처음 구매한 2,230명이고, 데이터 끝은 2011년 12월 9일, 관찰 일수는 최소 192일이라 180일 창은 전원 다 찼습니다. 피처 여섯 개와 레이블, 학습과 시험의 7 대 3 분할(random_state=2026)은 20편과 같습니다. <a class="term" href="#term-tree" data-tip="의사결정나무(decision tree): 피처에 대한 예 아니오 질문을 차례로 던져 행을 나누는 모델. 질문을 이어 가는 횟수가 깊이.">의사결정나무</a>는 scikit-learn의 DecisionTreeClassifier(random_state=2026)이고, <a class="term" href="#term-cv" data-tip="교차검증(cross-validation): 데이터를 여러 겹으로 나눠 한 겹씩 돌아가며 채점에 쓰고 점수를 평균 내는 방법.">교차검증</a>은 레이블 비율을 유지한 5겹(StratifiedKFold, shuffle, random_state=2026)입니다. 그림 3과 5의 무작위 분할은 random_state 0부터 199까지입니다. 서두의 보고서는 가상 예시입니다. 코드 실행 환경은 Python 3.12, scikit-learn 1.9.1, pandas 3.1.1, numpy 2.5.5, openpyxl 3.1.5입니다.</p>
