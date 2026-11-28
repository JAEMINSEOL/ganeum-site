---
title: "모델은 무엇을 배우나"
description: "지도학습과 비지도학습"
date: 2026-12-03T00:00:00+09:00
tags: ["머신러닝 기초", "지도학습", "비지도학습", "피처와 레이블"]
draft: false
---
<blockquote><p><strong>모델이 배우는 것은 표 안에 있는 규칙입니다. 표에 정답 열이 있으면 <a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>이고 없으면 <a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>입니다. 어느 쪽이든 무엇을 정답으로 주었는지와 무엇과 비교했는지를 모르면 결과를 읽을 수 없습니다.</strong></p></blockquote>

## 들어가며

<p>분석 도구의 소개 자료에 두 문장이 나란히 있습니다. AI가 재구매할 고객을 정확도 83%로 예측합니다. AI가 고객을 세 그룹으로 자동 분류합니다. 둘 다 모델이 한 일이라고 적혀 있지만 같은 종류의 일은 아니고, 83%가 높은 숫자인지도 이 문장만으로는 알 수 없습니다.</p>
<p>공개된 소매 거래 데이터로 두 학습을 하나씩 돌렸습니다. 재구매 여부를 맞히는 모델은 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>을 바꾸자 정확도 82.7%를 받고도 재구매 고객을 한 명도 찾지 못했습니다. 고객을 묶는 모델은 단위를 바꾸자 4,173명 가운데 4,137명을 한 묶음에 넣었습니다.</p>

## 정답 열의 유무로 갈리는 두 학습

<p>모델에 넣는 데이터는 표 하나입니다. 한 행이 고객 한 명이고, 열에는 그 고객에 대해 아는 것이 적혀 있습니다. 모델이 판단의 재료로 쓰는 열을 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>라고 부르고, 모델이 맞혀야 하는 열을 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이라고 부릅니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>고객</th><th>첫 구매 금액</th><th>첫 구매 품목 종류</th><th>영국 고객</th><th>180일 안에 다시 샀는가</th></tr></thead>
<tbody>
<tr><td>가</td><td>312파운드</td><td>24개</td><td>예</td><td>예</td></tr>
<tr><td>나</td><td>95파운드</td><td>6개</td><td>예</td><td>아니오</td></tr>
<tr><td>다</td><td>1,240파운드</td><td>41개</td><td>아니오</td><td>예</td></tr>
<tr><td>라</td><td>148파운드</td><td>11개</td><td>예</td><td>아니오</td></tr>
<tr><td>역할</td><td><a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a></td><td><a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a></td><td><a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a></td><td><a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a></td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 1. 모델에 넣는 표의 모양. 값은 설명을 위해 만든 예시입니다. 마지막 열이 있으면 <a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>, 없으면 <a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>의 입력이 됩니다.</p>
<p><a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>은 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이 있는 표로 합니다. 과거 고객의 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>와 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>을 함께 보여 주고, <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>에서 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>로 가는 규칙을 모델이 찾게 합니다. 규칙을 찾고 나면 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이 아직 없는 새 고객의 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>를 넣어 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>을 예측합니다.</p>
<p><a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>은 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a> 열이 없는 표로 합니다. 맞혀야 할 정답이 없으므로 예측을 하지 않고, <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>가 비슷한 행끼리 묶거나 표의 구조를 요약합니다. 서두의 첫 문장은 <a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>이고 둘째 문장은 <a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>입니다.</p>
<blockquote><p><strong><a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>에서 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>로 가는 규칙을 찾고, <a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>은 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a> 없이 비슷한 행을 묶습니다. 둘을 가르는 것은 표에 정답 열이 있는지입니다.</strong></p></blockquote>

## 지도학습: 기준선과 함께 읽는 정확도

<p>영국 온라인 소매점 데이터에서 2010년 6월부터 2011년 5월 사이에 처음 구매한 고객 2,230명을 골랐습니다. <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>는 첫 구매일에 알 수 있는 여섯 가지(구매 금액, 품목 종류 수, 수량, 영국 고객 여부, 구매한 달, 요일)이고, <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>은 첫 구매 뒤 180일 안에 다시 구매했는지입니다. 데이터는 2011년 12월 9일에 끝나며 2,230명 모두 180일 창이 다 찼습니다.</p>
<p>2,230명 가운데 1,561명으로 규칙을 찾게 하고, 모델이 본 적 없는 나머지 669명으로 채점했습니다. 모델은 669명 중 59.8%의 재구매 여부를 맞혔습니다. 59.8%가 큰지 작은지는 아무것도 배우지 않은 방법과 견주어야 정해집니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>방법</th><th>무엇을 하는가</th><th>시험 669명 정확도</th></tr></thead>
<tbody>
<tr><td><a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a></td><td>모든 고객을 더 많은 쪽(재구매함)으로 찍는다</td><td>50.8%</td></tr>
<tr><td>규칙 하나</td><td>첫 구매 품목 종류가 19개 이상이면 재구매로 본다</td><td>56.2%</td></tr>
<tr><td>모델</td><td><a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a> 여섯 개로 학습한 <a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 둘 중 하나인 레이블을 맞히는 데 쓰는 기본적인 지도학습 모델.">로지스틱 회귀</a></td><td>59.8%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 180일 안 재구매 여부를 맞히는 세 가지 방법의 정확도. 학습 1,561명, 시험 669명. 구매 한 번은 구매 일자 하루이고 취소 송장은 제외했습니다.</p>
<p><a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>를 전혀 보지 않고 전부 한쪽으로 찍는 방법입니다. 시험 고객의 50.8%가 재구매했으므로 전부 재구매한다고 찍으면 50.8%를 맞힙니다. 모델의 59.8%는 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>보다 9.0%p 높습니다. 모델이 배운 것의 크기는 59.8%가 아니라 이 9.0%p입니다.</p>
<p>가운데 행은 사람이 표를 보고 만들 수 있는 규칙입니다. 학습 고객의 첫 구매 품목 종류 중앙값인 19가지를 기준으로, 그 이상 산 고객을 재구매로 봅니다. 이 규칙 하나로 669명 중 376명(56.2%)을 맞히고, 모델은 400명(59.8%)을 맞혀 3.6%p를 더했습니다. 모델을 도입할지 정할 때는 이런 간단한 규칙과의 차이도 함께 봅니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd
from sklearn.cluster import KMeans
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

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

# 지도학습: 피처 = 첫 구매일의 정보, 레이블 = 그 뒤 N일 안에 다시 샀는가
first = days[days.k == 1].set_index("cid")
coh = first[(first.day >= "2010-06-01") & (first.day <= "2011-05-31")]
later = days[days.cid.isin(coh.index)].merge(coh.day.rename("first"), left_on="cid", right_index=True)
later["gap"] = (later.day - later["first"]).dt.days
X = pd.DataFrame({"log_amt": np.log(coh.amt), "items": coh["items"], "log_qty": np.log(coh.qty),
                  "uk": (coh.country == "United Kingdom").astype(int),
                  "month": coh.day.dt.month, "weekday": coh.day.dt.weekday})
print(f"신규 고객 {len(coh):,}명, 데이터 끝 {d.day.max():%Y-%m-%d}, 관찰 일수 최소 {(d.day.max() - coh.day).dt.days.min()}일")
for w in (180, 30):
    y = pd.Series(coh.index.isin(later[(later.gap > 0) & (later.gap <= w)].cid).astype(int), index=coh.index)
    Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=2026, stratify=y)
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(Xtr, ytr)
    pred = model.predict(Xte)
    base = max(yte.mean(), 1 - yte.mean())
    print(f"레이블 {w}일: 재구매 {y.mean()*100:.1f}% | 시험 {len(yte)}명 | 기준선 {base*100:.1f}% | 모델 {(pred == yte).mean()*100:.1f}% | "
          f"재구매 {int(yte.sum())}명 중 찾은 수 {int(((pred == 1) & (yte == 1)).sum())}명")

# 비지도학습: 레이블 없이 구매 횟수, 구매액, 마지막 구매 뒤 경과일로 묶기
p = days[(days.day >= "2011-01-01") & (days.day <= "2011-11-30")]
r = p.groupby("cid").agg(freq=("day", "nunique"), money=("amt", "sum"), last=("day", "max"))
r["recency"] = (pd.Timestamp("2011-11-30") - r["last"]).dt.days
scaled = StandardScaler().fit_transform(np.column_stack([np.log(r.freq), np.log(r.money), np.log1p(r.recency)]))
for name, data, k in (("로그와 표준화, k=3", scaled, 3), ("로그와 표준화, k=4", scaled, 4), ("원래 단위, k=3", r[["freq", "money", "recency"]].to_numpy(), 3)):
    lab = KMeans(n_clusters=k, n_init=10, random_state=2026).fit_predict(data)
    print(f"{name}: 군집 크기 {sorted(np.bincount(lab).tolist(), reverse=True)}")
# 신규 고객 2,230명, 데이터 끝 2011-12-09, 관찰 일수 최소 192일
# 레이블 180일: 재구매 50.9% | 시험 669명 | 기준선 50.8% | 모델 59.8% | 재구매 340명 중 찾은 수 209명
# 레이블 30일: 재구매 17.4% | 시험 669명 | 기준선 82.7% | 모델 82.7% | 재구매 116명 중 찾은 수 0명
# 로그와 표준화, k=3: 군집 크기 [1826, 1554, 793]
# 로그와 표준화, k=4: 군집 크기 [1433, 1215, 782, 743]
# 원래 단위, k=3: 군집 크기 [4137, 30, 6]
```

</details>
<blockquote><p><strong>정확도는 아무것도 배우지 않은 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>과 나란히 놓아야 읽을 수 있습니다. 모델 59.8%에서 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a> 50.8%를 뺀 9.0%p가 모델이 배운 몫입니다.</strong></p></blockquote>

## 레이블에 따라 달라지는 정확도의 의미

<p>같은 고객, 같은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>에서 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>만 30일 안 재구매로 바꿨습니다. 30일 안에 재구매한 고객은 17.4%뿐이라, <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 대부분이 아니오입니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>레이블</th><th>재구매 고객 비율</th><th>기준선 정확도</th><th>모델 정확도</th><th>시험 고객 중 재구매 고객을 찾은 수</th></tr></thead>
<tbody>
<tr><td>180일 안 재구매</td><td>50.9%</td><td>50.8%</td><td>59.8%</td><td>340명 중 209명</td></tr>
<tr><td>30일 안 재구매</td><td>17.4%</td><td>82.7%</td><td>82.7%</td><td>116명 중 0명</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>만 바꾼 두 모델. 고객 2,230명, <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a> 여섯 개, 학습과 시험의 비율(7 대 3)과 시험 인원 669명은 같고, 레이블 비율을 유지해 나눴으므로 시험에 든 고객은 두 모델이 다릅니다.</p>
<p>30일 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 모델은 정확도가 82.7%로 180일 모델의 59.8%보다 훨씬 높습니다. 그러나 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>도 82.7%입니다. 모든 고객을 재구매하지 않는다고 찍으면 82.7%를 맞히기 때문입니다. 실제로 이 모델은 669명 전원을 재구매하지 않는다고 예측했고, 재구매한 116명 가운데 한 명도 찾지 못했습니다.</p>
<p>서두의 정확도 83%가 이런 숫자일 수 있습니다. <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 한쪽이 드물수록 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>이 높아지고, 아무것도 찾지 못하는 모델도 높은 정확도를 받습니다. 정확도를 들으면 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이 무엇인지, <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 비율이 얼마인지, <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>이 얼마인지를 함께 물어야 합니다. <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 정의가 숫자를 바꾸는 문제는 재구매율을 다룬 <a href="https://data-ganeum.com/columns/repurchase-rate/">17편</a>과 같습니다.</p>
<blockquote><p><strong><a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>의 한쪽이 드물면 전부 반대쪽으로 찍는 것만으로 높은 정확도가 나옵니다. 정확도 82.7%인 모델이 재구매 고객 116명 중 한 명도 찾지 못했습니다.</strong></p></blockquote>

## 비지도학습: 정답 없이 묶은 고객 군집

<p>2011년 1월부터 11월까지 구매한 고객 4,173명에게는 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a> 없이 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a> 세 가지만 붙였습니다. 구매 횟수(구매한 날의 수), 구매액 합계, 마지막 구매 뒤 지난 날수입니다. <a class="term" href="#term-kmeans" data-tip="k-평균(k-means): 묶음 개수 k를 사람이 정해 주면 각 행을 가장 가까운 묶음의 중심에 배정하는 일을 되풀이하는 방법.">k-평균</a>(k-means)이라는 방법에 묶음을 세 개 만들라고 지정하면, 세 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>가 가까운 고객끼리 같은 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>에 들어갑니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>군집</th><th>고객 수</th><th>구매 횟수 중앙값</th><th>구매액 중앙값</th><th>마지막 구매 뒤 날수 중앙값</th><th>매출 비중</th></tr></thead>
<tbody>
<tr><td>1</td><td>793명 (19.0%)</td><td>7회</td><td>3,091파운드</td><td>8일</td><td>66.3%</td></tr>
<tr><td>2</td><td>1,554명 (37.2%)</td><td>3회</td><td>947파운드</td><td>35일</td><td>25.8%</td></tr>
<tr><td>3</td><td>1,826명 (43.8%)</td><td>1회</td><td>281파운드</td><td>132일</td><td>7.8%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 2011년 1월 1일부터 11월 30일까지 구매한 고객 4,173명을 <a class="term" href="#term-kmeans" data-tip="k-평균(k-means): 묶음 개수 k를 사람이 정해 주면 각 행을 가장 가까운 묶음의 중심에 배정하는 일을 되풀이하는 방법.">k-평균</a>으로 세 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>으로 묶은 결과. 세 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>는 로그를 취한 뒤 단위를 맞췄습니다.</p>
<p>세 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>은 읽기 쉽습니다. 자주 사고 최근에도 산 793명이 매출의 66.3%를 내고, 구매 횟수 중앙값이 1회이고 마지막 구매 뒤 중앙값 132일이 지난 1,826명이 7.8%를 냅니다. 여기에 단골, 일반, 이탈 같은 이름을 붙이면 고객이 원래 세 종류로 나뉘어 있었던 것처럼 보입니다.</p>
<p>그러나 세 개라는 숫자는 데이터에서 나온 것이 아니라 묶기 전에 사람이 정한 값입니다. <a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>에는 맞혔는지 틀렸는지 채점할 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이 있었지만, 여기에는 이 묶음이 옳은지 채점할 정답이 없습니다.</p>
<blockquote><p><strong><a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>의 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>가 가까운 고객을 묶은 요약입니다. 묶음의 개수는 사람이 정하고, 묶음이 옳은지 채점할 정답은 없습니다.</strong></p></blockquote>

## 설정에 따라 달라지는 묶음

<p>같은 4,173명을 설정만 바꿔 다시 묶으면 그림 5가 됩니다. 묶음 개수를 네 개로 바꾸면 가운데 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a> 1,554명이 갈라지고 한 번 산 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a> 1,826명에서도 고객이 빠져나와, 경계가 다른 네 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>이 생깁니다. 세 개가 맞는지 네 개가 맞는지 정해 주는 기준은 표 안에 없습니다.</p>
<figure>
<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="설정에 따른 군집 크기 비교" style="max-width:100%;height:auto">
<g font-size="13" fill="currentColor">
<text x="20" y="42">단위 맞춤, 3개</text>
<text x="20" y="102">단위 맞춤, 4개</text>
<text x="20" y="162">원래 단위, 3개</text>
<text x="246" y="68" text-anchor="middle">1,826명</text><text x="424" y="68" text-anchor="middle">1,554명</text><text x="548" y="68" text-anchor="middle">793명</text>
<text x="226" y="128" text-anchor="middle">1,433명</text><text x="365" y="128" text-anchor="middle">1,215명</text><text x="470" y="128" text-anchor="middle">782명</text><text x="551" y="128" text-anchor="middle">743명</text>
<text x="368" y="188" text-anchor="middle">4,137명 (99.1%)</text>
<text x="590" y="210" text-anchor="end">오른쪽 끝의 두 군집은 30명과 6명</text>
</g>
<g stroke="currentColor" stroke-width="1.5">
<rect x="150" y="24" width="192.5" height="28" fill="currentColor"/>
<rect x="342.5" y="24" width="163.9" height="28" fill="none"/>
<rect x="506.4" y="24" width="83.6" height="28" fill="currentColor" fill-opacity="0.4"/>
<rect x="150" y="84" width="151.1" height="28" fill="currentColor"/>
<rect x="301.1" y="84" width="128.1" height="28" fill="none"/>
<rect x="429.2" y="84" width="82.5" height="28" fill="currentColor" fill-opacity="0.4"/>
<rect x="511.7" y="84" width="78.3" height="28" fill="currentColor" fill-opacity="0.12"/>
<rect x="150" y="144" width="436.2" height="28" fill="currentColor"/>
<rect x="586.2" y="144" width="3.2" height="28" fill="none"/>
<rect x="589.4" y="144" width="0.6" height="28" fill="currentColor"/>
</g>
</svg>
<figcaption>그림 5. 같은 고객 4,173명을 세 가지 설정으로 묶었을 때의 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a> 크기. 막대의 가로 길이는 고객 수입니다.</figcaption>
</figure>
<p>더 큰 차이는 단위에서 나옵니다. 세 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>를 원래 단위 그대로 넣으면 4,137명이 한 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>에 들어가고 나머지 두 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>은 30명과 6명이 됩니다. 구매액은 수만 파운드까지 벌어지는데 구매 횟수와 날수는 수십에서 수백이라, 거리를 잴 때 구매액만 반영되기 때문입니다. 6명의 구매액 중앙값은 160,034파운드이고, 이 6명이 매출의 13.3%를 냅니다.</p>
<p>이 결과는 틀린 것이 아닙니다. 구매액이 아주 큰 고객을 따로 떼어 냈다는 점에서 <a href="https://data-ganeum.com/columns/outlier-and-whales/">13편</a>에서 본 고래를 찾은 셈입니다. 다만 그림 4와는 전혀 다른 묶음이고, 두 결과가 같은 고객을 같은 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>에 넣은 정도를 0에서 1로 재면 0.009입니다. <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a> 결과를 받으면 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>가 무엇인지, 단위를 어떻게 맞췄는지, 묶음 개수를 누가 정했는지를 함께 확인해야 합니다.</p>
<blockquote><p><strong><a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>, 단위, 묶음 개수를 바꾸면 달라집니다. 같은 고객 4,173명이 설정에 따라 1,826명, 1,554명, 793명으로도, 4,137명, 30명, 6명으로도 묶입니다.</strong></p></blockquote>

## 나가며

<ol>
<li>모델에 넣는 것은 표 하나이고, 판단의 재료가 되는 열이 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>, 맞혀야 하는 열이 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>입니다. <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a>이 있으면 <a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>, 없으면 <a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>입니다.</li>
<li><a class="term" href="#term-supervised" data-tip="지도학습(supervised learning): 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법.">지도학습</a>의 정확도는 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>과 함께 읽습니다. 180일 재구매 모델은 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a> 50.8%에 9.0%p를 더했고, 30일 재구매 모델은 정확도 82.7%로 <a class="term" href="#term-baseline" data-tip="기준선(baseline): 아무것도 배우지 않은 가장 단순한 방법의 성적. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도.">기준선</a>과 같으며 재구매 고객 116명 중 한 명도 찾지 못했습니다.</li>
<li><a class="term" href="#term-unsupervised" data-tip="비지도학습(unsupervised learning): 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법. 채점할 정답이 없다.">비지도학습</a>의 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>에는 채점할 정답이 없습니다. 묶음 개수는 사람이 정하고, 단위를 맞추지 않으면 4,173명 중 4,137명이 한 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a>에 들어갑니다.</li>
</ol>

## 용어

<ul>
<li id="term-supervised"><strong>지도학습(supervised learning)</strong>: 피처와 레이블이 함께 있는 과거 데이터에서 피처로 레이블을 맞히는 규칙을 찾는 방법입니다. 찾은 규칙으로 레이블이 없는 새 행을 예측합니다.</li>
<li id="term-unsupervised"><strong>비지도학습(unsupervised learning)</strong>: 레이블 없이 피처만으로 비슷한 행을 묶거나 구조를 요약하는 방법입니다. 결과를 채점할 정답이 없습니다.</li>
<li id="term-feature"><strong>피처(feature)</strong>: 모델이 판단의 재료로 쓰는 열입니다. 예측하려는 시점에 이미 알고 있는 값이어야 합니다.</li>
<li id="term-label"><strong>레이블(label)</strong>: 모델이 맞혀야 하는 열입니다. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정합니다.</li>
<li id="term-baseline"><strong>기준선(baseline)</strong>: 아무것도 배우지 않은 가장 단순한 방법의 성적입니다. 이 글에서는 모든 행을 더 많은 쪽으로 찍었을 때의 정확도입니다.</li>
<li id="term-kmeans"><strong>k-평균(k-means)</strong>: 묶음 개수 k를 사람이 정해 주면, 각 행을 가장 가까운 묶음의 중심에 배정하는 일을 되풀이해 군집을 만드는 방법입니다.</li>
<li id="term-logistic"><strong>로지스틱 회귀(logistic regression)</strong>: 예와 아니오처럼 둘 중 하나인 레이블을 맞히는 데 쓰는 기본적인 지도학습 모델입니다.</li>
<li id="term-cluster"><strong>군집(cluster)</strong>: 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음입니다. 피처, 단위, 묶음 개수에 따라 달라집니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Pedregosa, F. 외 (2011). Scikit-learn: Machine Learning in Python. <em>Journal of Machine Learning Research</em>, 12, 2825–2830.</li>
<li id="ref-3">Hastie, T., Tibshirani, R., &amp; Friedman, J. (2009). <em>The Elements of Statistical Learning</em> (2nd ed.). Springer.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 고객 ID가 있는 행만 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 구매 한 번은 고객이 구매한 날짜 하루입니다. 그림 1은 설명을 위해 만든 예시입니다. 그림 2와 3의 고객은 데이터 시작(2009년 12월 1일) 뒤 최소 6개월 동안 구매 기록이 없다가 2010년 6월 1일부터 2011년 5월 31일 사이에 처음 구매한 2,230명이고, 데이터 끝은 2011년 12월 9일, 관찰 일수는 최소 192일이라 180일 창은 전원 다 찼습니다. 모델은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>를 표준화한 <a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 둘 중 하나인 레이블을 맞히는 데 쓰는 기본적인 지도학습 모델.">로지스틱 회귀</a>이고, 학습과 시험은 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열. 무엇을 레이블로 정하는지가 모델이 무엇을 배우는지를 정한다.">레이블</a> 비율을 유지한 7 대 3 분할(random_state=2026)입니다. 그림 4와 5는 2011년 1월 1일부터 11월 30일까지 구매한 4,173명에 <a class="term" href="#term-kmeans" data-tip="k-평균(k-means): 묶음 개수 k를 사람이 정해 주면 각 행을 가장 가까운 묶음의 중심에 배정하는 일을 되풀이하는 방법.">k-평균</a>(n_init=10, random_state=2026)을 적용했고, 단위 맞춤은 세 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열. 예측하려는 시점에 이미 알고 있는 값이어야 한다.">피처</a>에 로그를 취한 뒤 표준화한 것입니다. 두 <a class="term" href="#term-cluster" data-tip="군집(cluster): 비지도학습이 피처가 가까운 행끼리 묶어 만든 묶음. 피처, 단위, 묶음 개수에 따라 달라진다.">군집</a> 결과가 일치하는 정도 0.009는 조정 랜드 지수입니다. 본문의 차이(9.0%p, 3.6%p)는 반올림 전 정확도로 계산했습니다. 서두의 소개 자료는 가상 예시입니다. 코드 실행 환경은 Python 3.12, scikit-learn 1.9.1, pandas 3.1.1, numpy 2.5.5, openpyxl 3.1.5입니다.</p>
