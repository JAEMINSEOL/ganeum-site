---
title: "학습 데이터에 미래 정보가 섞일 때"
description: "데이터 누수와 학습, 검증, 테스트 분리"
date: 2026-12-17T00:00:00+09:00
tags: ["머신러닝 기초", "데이터 누수", "모델 평가", "데이터 분할"]
draft: false
---
<blockquote><p><strong>고객 테이블의 집계 열 세 개를 피처에 넣자 시험 정확도가 59.8%에서 87.4%로 올랐고, <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에 알 수 있는 값으로 바꿔 넣자 49.2%가 됐습니다. <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에 없는 정보가 섞인 시험 점수는 운영에서 나오지 않습니다.</strong></p></blockquote>

## 들어가며

<p>재구매 예측 모델의 시험 정확도가 87.4%로 보고됩니다. 운영에 올리고 한 달 뒤의 적중률은 절반에 못 미칩니다. 학습에 쓰지 않은 고객으로 채점했으므로 과적합은 아닙니다.</p>
<p><a href="https://data-ganeum.com/columns/supervised-unsupervised/">20편</a>과 <a href="https://data-ganeum.com/columns/overfitting-cross-validation/">22편</a>의 재구매 예측 과제(신규 고객 2,230명, 첫 구매 뒤 180일 안 재구매 여부)에 누수를 세 가지로 넣었습니다. <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에 없는 값을 피처로 넣기, 나누기 전에 피처 고르기, 시간 순서를 섞어 나누기입니다. 세 경우 모두 시험 점수가 실제보다 높았습니다.</p>

## 예측 시점에 없는 값이 든 피처

<p>이 모델은 고객이 처음 구매한 날에 180일 안 재구매를 맞혀야 합니다. 고객 테이블의 총 구매 횟수, 총 구매액, 마지막 구매일은 데이터를 뽑은 날까지의 값이라 첫 구매 뒤의 구매가 들어 있습니다.</p>
<figure>
<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="예측 시점과 피처, 레이블, 집계 열의 기간" style="max-width:100%;height:auto">
<g stroke="currentColor" stroke-width="1">
<line x1="60" y1="170" x2="600" y2="170"/>
<line x1="230" y1="28" x2="230" y2="176" stroke-dasharray="4 4"/>
<line x1="420" y1="100" x2="420" y2="176" stroke-dasharray="4 4"/>
<line x1="590" y1="130" x2="590" y2="176" stroke-dasharray="4 4"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="60" y="40" width="170" height="26"/>
<rect x="230" y="84" width="190" height="26"/>
</g>
<rect x="60" y="128" width="530" height="26" fill="currentColor"/>
<g font-size="13" fill="currentColor">
<text x="145" y="58" text-anchor="middle">쓸 수 있는 피처</text>
<text x="325" y="102" text-anchor="middle">레이블을 정하는 180일</text>
<text x="230" y="20" text-anchor="middle">첫 구매일 = 예측 시점</text>
<text x="230" y="192" text-anchor="middle">첫 구매일</text>
<text x="420" y="192" text-anchor="middle">180일 뒤</text>
<text x="590" y="192" text-anchor="end">데이터를 뽑은 날</text>
<text x="325" y="212" text-anchor="middle">검은 막대: 고객 테이블의 집계 열이 담고 있는 기간</text>
</g>
</svg>
<figcaption>그림 1. <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>과 세 기간. 피처는 <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>까지의 정보만 쓸 수 있고, 고객 테이블의 집계 열은 레이블을 정하는 기간을 포함합니다.</figcaption>
</figure>
<div class="table-scroll">
<table>
<thead><tr><th>피처 구성</th><th>시험 669명 정확도</th><th>같은 모델에 예측 시점의 값을 넣었을 때</th></tr></thead>
<tbody>
<tr><td>첫 구매일 정보 여섯 개</td><td>59.8%</td><td>59.8%</td></tr>
<tr><td>여섯 개 + 총 구매 횟수</td><td>82.5%</td><td>49.2%</td></tr>
<tr><td>여섯 개 + 총 구매액</td><td>80.7%</td><td>48.9%</td></tr>
<tr><td>여섯 개 + 마지막 구매 뒤 날수</td><td>69.2%</td><td>50.8%</td></tr>
<tr><td>여섯 개 + 집계 열 세 개</td><td>87.4%</td><td>49.2%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 집계 열을 더한 모델의 시험 정확도. 오른쪽 열은 시험 고객의 집계 열을 첫 구매일 시점의 값(구매 횟수 1, 구매액은 첫 구매액, 날수 0)으로 바꿔 넣은 결과입니다. 기준선은 50.8%입니다.</p>
<p>총 구매 횟수가 1인 고객의 180일 안 재구매는 0%이고 2 이상인 고객은 78.3%입니다. 이 열은 레이블을 거의 그대로 담고 있습니다. 운영에서는 첫 구매일에 예측하므로 총 구매 횟수가 모든 고객에게 1이고, 그 값을 넣으면 집계 열 세 개를 쓴 모델은 669명 전원을 재구매하지 않는다고 예측합니다.</p>
<p><a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에는 알 수 없는 정보가 <a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터.">학습 데이터</a>에 들어가는 일이 <a class="term" href="#term-leakage" data-tip="데이터 누수(data leakage): 예측하는 시점에는 알 수 없는 정보가 학습 데이터에 들어가는 일. 시험 점수는 높게 나오지만 운영에서는 나오지 않는다.">데이터 누수</a>입니다. 같은 열이 <a class="term" href="#term-test" data-tip="시험 데이터(test data): 학습에도 고르는 데도 쓰지 않고 마지막 성적을 내는 데만 쓰는 데이터.">시험 데이터</a>에도 들어 있어서, 과적합과 달리 시험 점수로는 드러나지 않습니다.</p>
<blockquote><p><strong>피처는 <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>까지의 정보로만 만듭니다. 누수는 시험 점수를 올리고 운영 성적은 올리지 않습니다.</strong></p></blockquote>

## 분할보다 먼저 한 피처 선택

<p>레이블과 무관한 무작위 숫자 열 2,000개에서 레이블과 관계가 가장 강해 보이는 20개를 골라 모델을 학습했습니다. 고르는 일을 전체 고객으로 먼저 했을 때와 겹마다 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a> 안에서 했을 때를 비교했습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>피처 20개를 고른 시점</th><th>5겹 교차검증 정확도</th></tr></thead>
<tbody>
<tr><td>전체 데이터로 먼저 고른 뒤 교차검증</td><td>59.8%</td></tr>
<tr><td>겹마다 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a> 안에서 고르기</td><td>51.1%</td></tr>
<tr><td>기준선</td><td>50.9%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 무작위 숫자 열 2,000개에서 레이블과 관계가 강한 20개를 고른 모델의 교차검증 정확도. 열은 레이블과 무관하게 만들었습니다.</p>
<p>열이 2,000개면 우연히 레이블과 맞아떨어지는 열이 나옵니다. 전체 데이터로 고르면 채점에 쓸 고객까지 보고 고른 것이어서 그 우연이 채점에서도 통합니다. 59.8%는 실제 피처 여섯 개로 만든 모델의 시험 정확도와 같은 숫자입니다.</p>
<p>결측값 채우기, 단위 맞추기, 이상치 기준 정하기도 데이터에서 값을 계산하는 단계라 같은 규칙을 따릅니다.</p>
<blockquote><p><strong>데이터를 보고 정하는 단계는 나눈 뒤에 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a> 안에서만 합니다.</strong></p></blockquote>

## 시간 순서를 섞은 분할

<p>운영에서는 과거 고객으로 학습한 모델이 미래 고객을 맞힙니다. 2011년 1월까지 처음 구매한 1,710명으로 학습하고 2월부터 5월에 처음 구매한 520명으로 채점하는 시간 순서 분할을 무작위 분할과 비교했습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>분할 방식</th><th>피처 여섯 개</th><th>구매한 달을 뺀 다섯 개</th><th>구매한 달 피처의 효과</th></tr></thead>
<tbody>
<tr><td>무작위 분할 (200번의 중앙값)</td><td>56.7%</td><td>55.2%</td><td>+1.5%p</td></tr>
<tr><td>시간 순서 분할 (시험 520명)</td><td>53.7%</td><td>59.8%</td><td>−6.2%p</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 분할 방식에 따른 시험 정확도. 무작위 분할은 시험 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>을 같은 크기(520명)로 맞춰 200번 반복했습니다. 시간 순서 분할의 시험 기준선은 52.9%입니다.</p>
<p>학습 기간의 재구매율은 2010년 6월 61.5%에서 12월 32.9%까지 달마다 내려갔습니다. 모델이 구매한 달 피처로 배운 이 흐름은 이듬해 2월부터 5월 고객에게 맞지 않았습니다.</p>
<p>무작위 분할은 시험 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>과 같은 달의 고객을 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>에 넣어 줍니다. 그래서 같은 피처가 무작위 분할 200번 가운데 72.5%에서 도움이 되는 것으로 나왔습니다. 시간 순서 분할은 시험 고객 520명에 대한 한 번의 채점이라 22편에서 잰 만큼 흔들립니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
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
first = days[days.k == 1].set_index("cid")
coh = first[(first.day >= "2010-06-01") & (first.day <= "2011-05-31")]
mine = days[days.cid.isin(coh.index)].merge(coh.day.rename("first"), left_on="cid", right_index=True)
mine["gap"] = (mine.day - mine["first"]).dt.days
y = pd.Series(coh.index.isin(mine[(mine.gap > 0) & (mine.gap <= 180)].cid).astype(int), index=coh.index)   # 180일 안 재구매
X = pd.DataFrame({"log_amt": np.log(coh.amt), "items": coh["items"], "log_qty": np.log(coh.qty),
                  "uk": (coh.country == "United Kingdom").astype(int),
                  "month": coh.day.dt.month, "weekday": coh.day.dt.weekday})
model = lambda: make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
tr, te = train_test_split(coh.index, test_size=0.3, random_state=2026, stratify=y)

# 1) 고객 테이블의 집계 열(데이터 끝 시점의 값)을 피처에 더하기
agg = mine.groupby("cid").agg(n=("day", "nunique"), total=("amt", "sum"), last=("day", "max")).reindex(coh.index)
leak = pd.DataFrame({"total_days": agg.n, "log_total_amt": np.log(agg.total), "recency": (d.day.max() - agg["last"]).dt.days})
at_first = pd.DataFrame({"total_days": 1, "log_total_amt": np.log(coh.amt), "recency": 0}, index=coh.index)   # 첫 구매일 시점의 같은 열
clean = model().fit(X.loc[tr], y[tr])
leaky = model().fit(X.join(leak).loc[tr], y[tr])
print(f"첫 구매일 정보만: 시험 {clean.score(X.loc[te], y[te])*100:.1f}%")
print(f"집계 열 세 개 추가: 시험 {leaky.score(X.join(leak).loc[te], y[te])*100:.1f}%, 예측 시점 값으로 바꾸면 {leaky.score(X.join(at_first).loc[te], y[te])*100:.1f}%")

# 2) 무작위 숫자 열 2,000개에서 20개 고르기: 분할 전에 고를 때와 겹 안에서 고를 때
Z = np.random.default_rng(2026).standard_normal((len(y), 2000))
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=2026)
before = cross_val_score(LogisticRegression(max_iter=1000), SelectKBest(f_classif, k=20).fit_transform(Z, y), y, cv=cv).mean()
inside = cross_val_score(make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression(max_iter=1000)), Z, y, cv=cv).mean()
print(f"무작위 열: 전체 데이터로 고른 뒤 교차검증 {before*100:.1f}%, 겹 안에서 고르는 교차검증 {inside*100:.1f}%")

# 3) 시간 순서 분할: 2011년 1월까지 첫 구매한 고객으로 학습, 2월부터 5월 고객으로 시험
past, future = coh.index[coh.day <= "2011-01-31"], coh.index[coh.day >= "2011-02-01"]
for name, cols in (("피처 여섯 개", list(X.columns)), ("구매한 달 제외", [c for c in X.columns if c != "month"])):
    by_time = model().fit(X.loc[past, cols], y[past]).score(X.loc[future, cols], y[future]) * 100
    rnd = []
    for seed in range(200):
        a, b = train_test_split(coh.index, test_size=len(future) / len(coh), random_state=seed, stratify=y)
        rnd.append(model().fit(X.loc[a, cols], y[a]).score(X.loc[b, cols], y[b]) * 100)
    print(f"{name}: 시간 순서 분할 {by_time:.1f}% (시험 {len(future)}명), 무작위 분할 200번 중앙값 {np.median(rnd):.1f}%")
# 첫 구매일 정보만: 시험 59.8%
# 집계 열 세 개 추가: 시험 87.4%, 예측 시점 값으로 바꾸면 49.2%
# 무작위 열: 전체 데이터로 고른 뒤 교차검증 59.8%, 겹 안에서 고르는 교차검증 51.1%
# 피처 여섯 개: 시간 순서 분할 53.7% (시험 520명), 무작위 분할 200번 중앙값 56.7%
# 구매한 달 제외: 시간 순서 분할 59.8% (시험 520명), 무작위 분할 200번 중앙값 55.2%
```

</details>
<blockquote><p><strong>미래를 예측하는 모델은 과거로 학습하고 그 뒤의 기간으로 채점합니다.</strong></p></blockquote>

## 세 파티션의 용도와 누수 점검 질문

<p>학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>으로 규칙을 찾고, 검증 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>으로 모델과 설정을 고르고, 시험 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>으로 마지막에 한 번 성적을 냅니다. 22편에서 고르는 데 쓴 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>의 점수는 58.4%, 손대지 않은 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>의 점수는 56.6%였습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>파티션</th><th>하는 일</th><th>누수가 생기는 경우</th></tr></thead>
<tbody>
<tr><td><a class="term" href="#term-train" data-tip="학습 데이터(training data): 모델이 규칙을 찾는 데 쓰는 데이터.">학습 데이터</a></td><td>규칙 찾기. <a class="term" href="#term-selection" data-tip="피처 선택(feature selection): 여러 피처 가운데 레이블과 관계가 강한 것만 골라 쓰는 단계. 학습 파티션 안에서만 한다.">피처 선택</a>, 결측값 채우기, 단위 맞추기의 기준도 여기서만 계산</td><td><a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a> 뒤의 정보로 만든 피처가 들어감</td></tr>
<tr><td><a class="term" href="#term-valid" data-tip="검증 데이터(validation data): 여러 모델과 설정 가운데 하나를 고르는 데 쓰는 데이터.">검증 데이터</a></td><td>모델과 설정 고르기</td><td>나누기 전에 전체 데이터로 전처리나 <a class="term" href="#term-selection" data-tip="피처 선택(feature selection): 여러 피처 가운데 레이블과 관계가 강한 것만 골라 쓰는 단계. 학습 파티션 안에서만 한다.">피처 선택</a>을 함</td></tr>
<tr><td><a class="term" href="#term-test" data-tip="시험 데이터(test data): 학습에도 고르는 데도 쓰지 않고 마지막 성적을 내는 데만 쓰는 데이터.">시험 데이터</a></td><td>마지막에 한 번 성적 내기</td><td>점수를 보고 모델을 고치는 일을 되풀이함. 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>과 같은 시기, 같은 고객이 섞임</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 세 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>의 용도와 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>마다 누수가 생기는 경우.</p>
<p>모델 성적을 받으면 네 가지를 묻습니다. 피처마다 <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에 그 값을 알 수 있는지, <a class="term" href="#term-selection" data-tip="피처 선택(feature selection): 여러 피처 가운데 레이블과 관계가 강한 것만 골라 쓰는 단계. 학습 파티션 안에서만 한다.">피처 선택</a>과 전처리를 나누기 전에 했는지, 시험 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>이 학습 <a class="term" href="#term-partition" data-tip="파티션(partition): 데이터를 겹치지 않게 나눈 부분 하나. 학습, 검증, 시험처럼 용도를 하나씩 맡긴다.">파티션</a>보다 뒤의 기간인지, 시험 점수를 몇 번 보고 모델을 고쳤는지입니다.</p>
<blockquote><p><strong>기대보다 훨씬 높은 시험 점수는 누수부터 확인합니다.</strong></p></blockquote>

## 나가며

<ol>
<li><a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>에 없는 집계 열 세 개는 시험 정확도를 87.4%로 올렸고, <a class="term" href="#term-predtime" data-tip="예측 시점(prediction time): 모델이 실제로 예측을 내놓아야 하는 순간. 피처는 이 시점까지의 정보로만 만든다.">예측 시점</a>의 값으로는 49.2%였습니다.</li>
<li>나누기 전에 고른 피처는 무작위 숫자 열로도 교차검증 59.8%를 냈고, 겹 안에서 고르면 51.1%였습니다.</li>
<li>구매한 달 피처는 무작위 분할에서 정확도를 1.5%p 올렸고, 시간 순서 분할에서는 6.2%p 내렸습니다.</li>
</ol>

## 용어

<ul>
<li id="term-leakage"><strong>데이터 누수(data leakage)</strong>: 예측하는 시점에는 알 수 없는 정보가 학습 데이터에 들어가는 일입니다. 시험 점수는 높게 나오지만 운영에서는 그 점수가 나오지 않습니다.</li>
<li id="term-predtime"><strong>예측 시점(prediction time)</strong>: 모델이 실제로 예측을 내놓아야 하는 순간입니다. 피처는 이 시점까지의 정보로만 만듭니다.</li>
<li id="term-train"><strong>학습 데이터(training data)</strong>: 모델이 규칙을 찾는 데 쓰는 데이터입니다.</li>
<li id="term-valid"><strong>검증 데이터(validation data)</strong>: 여러 모델과 설정 가운데 하나를 고르는 데 쓰는 데이터입니다.</li>
<li id="term-test"><strong>시험 데이터(test data)</strong>: 학습에도 고르는 데도 쓰지 않고 마지막 성적을 내는 데만 쓰는 데이터입니다. 테스트 데이터라고도 부릅니다.</li>
<li id="term-partition"><strong>파티션(partition)</strong>: 데이터를 겹치지 않게 나눈 부분 하나입니다. 학습, 검증, 시험처럼 파티션마다 용도를 하나씩 맡깁니다.</li>
<li id="term-selection"><strong>피처 선택(feature selection)</strong>: 여러 피처 가운데 레이블과 관계가 강한 것만 골라 쓰는 단계입니다. 데이터를 보고 정하는 단계이므로 학습 파티션 안에서만 합니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Kaufman, S., Rosset, S., Perlich, C., &amp; Stitelman, O. (2012). Leakage in Data Mining: Formulation, Detection, and Avoidance. <em>ACM Transactions on Knowledge Discovery from Data</em>, 6(4), 1–21.</li>
<li id="ref-3">Hastie, T., Tibshirani, R., &amp; Friedman, J. (2009). <em>The Elements of Statistical Learning</em> (2nd ed.). Springer.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 고객 ID가 있는 행만 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 구매 한 번은 고객이 구매한 날짜 하루입니다. 고객은 2010년 6월 1일부터 2011년 5월 31일 사이에 처음 구매한 2,230명이고, 데이터 끝은 2011년 12월 9일, 관찰 일수는 최소 192일이라 180일 창은 전원 다 찼습니다. 피처 여섯 개, 레이블, 모델(표준화한 로지스틱 회귀), 학습과 시험의 7 대 3 분할(random_state=2026)은 20편과 같습니다. 집계 열은 데이터 끝 시점까지의 구매 일자 수, 구매액 합계(로그), 마지막 구매일부터 데이터 끝까지의 날수입니다. 무작위 숫자 열은 numpy의 default_rng(2026)으로 만든 표준정규 난수이고, <a class="term" href="#term-selection" data-tip="피처 선택(feature selection): 여러 피처 가운데 레이블과 관계가 강한 것만 골라 쓰는 단계. 학습 파티션 안에서만 한다.">피처 선택</a>은 scikit-learn의 SelectKBest(f_classif, k=20)입니다. 시간 순서 분할은 첫 구매일 2011년 1월 31일을 경계로 했고, 비교용 무작위 분할은 random_state 0부터 199까지입니다. 서두의 보고는 가상 예시입니다. 코드 실행 환경은 Python 3.12, scikit-learn 1.9.1, pandas 3.1.1, numpy 2.5.5, openpyxl 3.1.5입니다.</p>
