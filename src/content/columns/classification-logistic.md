---
title: "예 아니오를 맞히는 모델"
description: "분류와 로지스틱 회귀"
date: 2026-12-24T00:00:00+09:00
tags: ["머신러닝 기초", "분류", "로지스틱 회귀", "예측 확률"]
draft: false
---
<blockquote><p><strong>재구매 예측 모델은 고객마다 예 아니오가 아니라 확률을 내놓습니다. 시험 고객 669명 가운데 83.4%의 확률이 40%와 60% 사이였고, 예 아니오를 가르는 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>을 0.5에서 0.4로 옮기자 재구매로 예측한 고객이 347명에서 630명으로 늘었습니다.</strong></p></blockquote>

## 들어가며

<p>재구매 예측 모델이 재구매할 고객의 목록을 내놓고, 마케팅팀이 그 목록에 쿠폰을 보냅니다. 180일 뒤에 세어 보니 목록에 없던 고객 10명 가운데 4명이 다시 샀습니다. 목록은 모델이 낸 값이 아니라, 모델이 낸 확률에 누군가 0.5라는 선을 그어 만든 것이었습니다.</p>
<p><a href="https://data-ganeum.com/columns/supervised-unsupervised/">20편</a>의 재구매 예측 과제(신규 고객 2,230명, 첫 구매 뒤 180일 안 재구매 여부)에서 <a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>가 내놓는 확률과 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>를 꺼내 쟀습니다. 확률은 대부분 절반 근처에 몰려 있었고, 선을 조금 옮기면 목록의 크기가 크게 달라졌으며, <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 함께 넣은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>에 따라 크기가 달라졌습니다.</p>

## 같은 표에서 갈리는 분류와 회귀

<p>맞히려는 값이 범주면 <a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a>이고 숫자면 <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a>입니다. 고객 2,230명의 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 여섯 개는 그대로 두고 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>만 바꾸면 한 표에서 두 문제가 나옵니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>문제</th><th>레이블</th><th>레이블의 값</th><th>성적을 재는 법</th><th>시험 669명 결과</th><th>아무것도 배우지 않은 방법</th></tr></thead>
<tbody>
<tr><td><a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a></td><td>첫 구매 뒤 180일 안에 다시 샀는가</td><td>예 1,134명, 아니오 1,096명</td><td>맞힌 고객의 비율(정확도)</td><td>59.8%</td><td>50.8% (전부 재구매로 찍기)</td></tr>
<tr><td><a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a></td><td>첫 구매 뒤 180일 동안 산 금액</td><td>0파운드 1,096명, 중앙값 45파운드, 최대 47,334파운드</td><td>예측과 실제의 차이 평균(<a class="term" href="#term-mae" data-tip="평균 절대 오차(mean absolute error): 예측한 숫자와 실제 숫자의 차이를 부호 없이 평균한 값.">평균 절대 오차</a>)</td><td>576파운드</td><td>479파운드 (전부 학습 고객의 중앙값으로 찍기)</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 1. 같은 고객 2,230명, 같은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 여섯 개에 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>만 바꾼 두 문제. 데이터 끝은 2011년 12월 9일이고 고객 모두 180일 창이 다 찼습니다.</p>
<p><a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a> 쪽의 구매액은 소수 고객에게 쏠려 있어서, 직선 관계를 가정한 이 모델은 중앙값 하나로 찍는 방법보다 <a class="term" href="#term-mae" data-tip="평균 절대 오차(mean absolute error): 예측한 숫자와 실제 숫자의 차이를 부호 없이 평균한 값.">평균 절대 오차</a>가 컸습니다. 구매액의 쏠림은 <a href="https://data-ganeum.com/columns/outlier-and-whales/">13편</a>에서 다뤘습니다.</p>
<p><a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>는 이름에 <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a>가 들어 있지만 <a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a>에 쓰는 모델입니다. 범주를 직접 맞히지 않고 그 범주일 확률을 숫자로 계산하는 방식에서 온 이름입니다.</p>
<blockquote><p><strong>같은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>라도 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>을 바꾸면 문제의 종류와 성적을 재는 법이 달라집니다.</strong></p></blockquote>

## 예 아니오 대신 나오는 확률

<p><a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>는 고객마다 재구매 확률을 하나씩 내놓습니다. 시험 고객 669명의 확률은 가장 낮은 고객이 29.7%, 가장 높은 고객이 79.4%였습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>예측 확률 구간</th><th>고객 수</th><th>구간의 평균 예측 확률</th><th>실제 재구매한 고객</th><th>실제 재구매율</th></tr></thead>
<tbody>
<tr><td>30% 미만</td><td>2명</td><td>29.8%</td><td>1명</td><td>50.0%</td></tr>
<tr><td>30~40%</td><td>37명</td><td>36.7%</td><td>11명</td><td>29.7%</td></tr>
<tr><td>40~50%</td><td>283명</td><td>45.8%</td><td>119명</td><td>42.0%</td></tr>
<tr><td>50~60%</td><td>275명</td><td>54.6%</td><td>167명</td><td>60.7%</td></tr>
<tr><td>60~70%</td><td>67명</td><td>63.0%</td><td>41명</td><td>61.2%</td></tr>
<tr><td>70% 이상</td><td>5명</td><td>73.7%</td><td>1명</td><td>20.0%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 시험 고객 669명의 예측 확률 구간별 고객 수와 실제 재구매율.</p>
<figure>
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="예측 확률 구간별 평균 예측 확률과 실제 재구매율" style="max-width:100%;height:auto">
<g stroke="currentColor" stroke-width="1">
<line x1="80" y1="250" x2="560" y2="250"/>
<line x1="80" y1="40" x2="80" y2="250"/>
<line x1="80" y1="250" x2="560" y2="40" stroke-dasharray="5 4"/>
</g>
<g fill="currentColor">
<circle cx="213.6" cy="216.1" r="6"/>
<circle cx="286.4" cy="173" r="9.6"/>
<circle cx="356.8" cy="107.6" r="9.5"/>
<circle cx="424" cy="105.8" r="6.7"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="158.4" cy="145" r="4"/>
<circle cx="509.6" cy="250" r="4"/>
</g>
<g font-size="13" fill="currentColor">
<text x="72" y="254" text-anchor="end">20%</text>
<text x="72" y="149" text-anchor="end">50%</text>
<text x="72" y="44" text-anchor="end">80%</text>
<text x="80" y="270" text-anchor="middle">20%</text>
<text x="320" y="270" text-anchor="middle">50%</text>
<text x="560" y="270" text-anchor="middle">80%</text>
<text x="320" y="294" text-anchor="middle">구간의 평균 예측 확률</text>
<text x="24" y="145" text-anchor="middle" transform="rotate(-90 24 145)">실제 재구매율</text>
<text x="158.4" y="132" text-anchor="middle">2명</text>
<text x="213.6" y="240" text-anchor="middle">37명</text>
<text x="302" y="190">283명</text>
<text x="340" y="96" text-anchor="end">275명</text>
<text x="440" y="122">67명</text>
<text x="509.6" y="238" text-anchor="middle">5명</text>
<text x="96" y="58">점선: 예측과 실제가 같은 선</text>
</g>
</svg>
<figcaption>그림 3. 구간의 평균 예측 확률과 실제 재구매율. 검은 점은 고객이 37명 이상인 구간이고 점의 크기는 고객 수입니다. 빈 점은 고객이 2명과 5명인 양 끝 구간입니다.</figcaption>
</figure>
<p>고객이 37명 이상인 가운데 네 구간에서는 예측 확률이 높은 구간일수록 실제 재구매율도 높았고, 둘의 차이는 7.0%p 이내였습니다. 양 끝 구간은 고객 수가 적어 판단할 수 없습니다.</p>
<p><a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 여섯 개로는 고객을 크게 가르지 못한다는 사실이 확률의 분포에 드러나고, 정확도 하나만 보면 이 정보는 사라집니다.</p>
<blockquote><p><strong><a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a> 모델의 출력은 확률이고, 그 확률을 믿을 수 있는지는 구간별 실제 비율과 견주어 확인합니다.</strong></p></blockquote>

## 확률을 예 아니오로 바꾸는 기준값

<p>예 아니오는 확률에 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>을 대어 만듭니다. 확률이 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a> 이상이면 재구매로, 아니면 재구매 안 함으로 예측합니다. 관례는 0.5이지만 정해진 값은 아닙니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>기준값</th><th>재구매로 예측한 고객</th><th>그중 재구매하지 않은 고객</th><th>재구매 안 함으로 예측한 고객</th><th>그중 재구매한 고객</th><th>정확도</th></tr></thead>
<tbody>
<tr><td>0.4</td><td>630명</td><td>302명</td><td>39명</td><td>12명</td><td>53.1%</td></tr>
<tr><td>0.5</td><td>347명</td><td>138명</td><td>322명</td><td>131명</td><td>59.8%</td></tr>
<tr><td>0.6</td><td>72명</td><td>30명</td><td>597명</td><td>298명</td><td>51.0%</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 같은 모델, 같은 시험 고객 669명에 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>만 바꾼 결과. 실제 재구매 고객은 340명입니다.</p>
<p>정확도는 0.5에서 가장 높지만 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>을 정확도로 정하지는 않습니다. 틀림에는 두 종류가 있고 값이 다릅니다. 쿠폰 한 장의 비용이 작고 재구매 고객을 놓치는 손해가 크면 낮은 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>이 맞고, 수량이 한정된 고가의 혜택이라면 높은 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>이 맞습니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import numpy as np, pandas as pd
from sklearn.linear_model import LinearRegression, LogisticRegression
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
first = days[days.k == 1].set_index("cid")
coh = first[(first.day >= "2010-06-01") & (first.day <= "2011-05-31")]
later = days[days.cid.isin(coh.index)].merge(coh.day.rename("first"), left_on="cid", right_index=True)
later["gap"] = (later.day - later["first"]).dt.days
win = later[(later.gap > 0) & (later.gap <= 180)]                                       # 첫 구매 뒤 180일
y = pd.Series(coh.index.isin(win.cid).astype(int), index=coh.index)                     # 분류 레이블: 다시 샀는가
y_amt = win.groupby("cid").amt.sum().reindex(coh.index).fillna(0.0)                     # 회귀 레이블: 얼마를 샀는가(파운드)
X = pd.DataFrame({"log_amt": np.log(coh.amt), "items": coh["items"], "log_qty": np.log(coh.qty),
                  "uk": (coh.country == "United Kingdom").astype(int),
                  "month": coh.day.dt.month, "weekday": coh.day.dt.weekday})
tr, te = train_test_split(coh.index, test_size=0.3, random_state=2026, stratify=y)
print(f"고객 {len(X):,}명 | 분류 레이블: 재구매 {int(y.sum()):,}명, 아님 {int((1 - y).sum()):,}명 | 회귀 레이블: 중앙값 {y_amt.median():.0f}파운드, 최대 {y_amt.max():,.0f}파운드")

reg = make_pipeline(StandardScaler(), LinearRegression()).fit(X.loc[tr], y_amt[tr])
mae = np.abs(reg.predict(X.loc[te]) - y_amt[te]).mean()
mae_median = np.abs(y_amt[tr].median() - y_amt[te]).mean()
print(f"회귀: 시험 평균 절대 오차 {mae:.0f}파운드, 학습 중앙값으로만 찍으면 {mae_median:.0f}파운드")

clf = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X.loc[tr], y[tr])
p = pd.Series(clf.predict_proba(X.loc[te])[:, 1], index=te)                             # 고객마다 재구매 확률
yt = y[te]
print(f"예측 확률: 최소 {p.min()*100:.1f}%, 최대 {p.max()*100:.1f}%, 40~60% 사이 {((p >= 0.4) & (p < 0.6)).mean()*100:.1f}%, 평균 {p.mean()*100:.1f}% (실제 재구매율 {yt.mean()*100:.1f}%)")
band = pd.cut(p, [0, 0.3, 0.4, 0.5, 0.6, 0.7, 1.01], right=False, labels=["30% 미만", "30~40%", "40~50%", "50~60%", "60~70%", "70% 이상"])
for name, g in yt.groupby(band, observed=False):
    print(f"  {name}: {len(g)}명, 평균 예측 확률 {p[g.index].mean()*100:.1f}%, 실제 재구매 {int(g.sum())}명 ({g.mean()*100:.1f}%)")

for cut in (0.4, 0.5, 0.6):                                                             # 확률을 예 아니오로 바꾸는 기준값
    yes = p >= cut
    print(f"기준값 {cut}: 재구매로 예측 {int(yes.sum())}명(실제 재구매 {int(yt[yes].sum())}명) | 재구매 안 함으로 예측 {int((~yes).sum())}명(실제 재구매 {int(yt[~yes].sum())}명) | 정확도 {(yes.astype(int) == yt).mean()*100:.1f}%")

coef = pd.Series(clf[-1].coef_[0], index=X.columns)
print("표준화 계수:", {k: round(float(v), 3) for k, v in coef.sort_values(key=abs, ascending=False).items()})
no_qty = [c for c in X.columns if c != "log_qty"]
alt = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X.loc[tr, no_qty], y[tr])
only = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X.loc[tr, ["log_amt"]], y[tr])
print(f"구매 금액의 계수: 여섯 개 모델 {coef['log_amt']:+.3f}, 수량을 뺀 모델 {alt[-1].coef_[0][0]:+.3f}, 금액만 쓴 모델 {only[-1].coef_[0][0]:+.3f} (금액과 수량의 상관 {X.loc[tr].corr().loc['log_amt', 'log_qty']:.2f})")
# 고객 2,230명 | 분류 레이블: 재구매 1,134명, 아님 1,096명 | 회귀 레이블: 중앙값 45파운드, 최대 47,334파운드
# 회귀: 시험 평균 절대 오차 576파운드, 학습 중앙값으로만 찍으면 479파운드
# 예측 확률: 최소 29.7%, 최대 79.4%, 40~60% 사이 83.4%, 평균 50.8% (실제 재구매율 50.8%)
#   30% 미만: 2명, 평균 예측 확률 29.8%, 실제 재구매 1명 (50.0%)
#   30~40%: 37명, 평균 예측 확률 36.7%, 실제 재구매 11명 (29.7%)
#   40~50%: 283명, 평균 예측 확률 45.8%, 실제 재구매 119명 (42.0%)
#   50~60%: 275명, 평균 예측 확률 54.6%, 실제 재구매 167명 (60.7%)
#   60~70%: 67명, 평균 예측 확률 63.0%, 실제 재구매 41명 (61.2%)
#   70% 이상: 5명, 평균 예측 확률 73.7%, 실제 재구매 1명 (20.0%)
# 기준값 0.4: 재구매로 예측 630명(실제 재구매 328명) | 재구매 안 함으로 예측 39명(실제 재구매 12명) | 정확도 53.1%
# 기준값 0.5: 재구매로 예측 347명(실제 재구매 209명) | 재구매 안 함으로 예측 322명(실제 재구매 131명) | 정확도 59.8%
# 기준값 0.6: 재구매로 예측 72명(실제 재구매 42명) | 재구매 안 함으로 예측 597명(실제 재구매 298명) | 정확도 51.0%
# 표준화 계수: {'month': -0.201, 'log_qty': 0.14, 'items': 0.09, 'weekday': 0.062, 'log_amt': 0.054, 'uk': -0.033}
# 구매 금액의 계수: 여섯 개 모델 +0.054, 수량을 뺀 모델 +0.157, 금액만 쓴 모델 +0.203 (금액과 수량의 상관 0.80)
```

</details>
<blockquote><p><strong><a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>은 모델이 정하지 않습니다. 쓰는 사람이 두 가지 틀림의 비용을 견주어 정합니다.</strong></p></blockquote>

## 계수의 방향과 크기

<p><a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>는 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>마다 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a> 하나를 학습합니다. <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>가 양수면 그 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>가 클수록 재구매 확률이 올라가고 음수면 내려갑니다. <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>의 단위를 맞춘 뒤 학습했으므로 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>의 크기를 서로 견줄 수 있습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>피처 (첫 구매일의 정보)</th><th>표준화 계수</th><th>피처가 클수록 재구매 확률</th></tr></thead>
<tbody>
<tr><td>구매한 달 (1~12)</td><td>−0.201</td><td>내려감</td></tr>
<tr><td>수량 (로그)</td><td>+0.140</td><td>올라감</td></tr>
<tr><td>품목 종류 수</td><td>+0.090</td><td>올라감</td></tr>
<tr><td>요일 (월 0 ~ 일 6)</td><td>+0.062</td><td>올라감</td></tr>
<tr><td>구매 금액 (로그)</td><td>+0.054</td><td>올라감</td></tr>
<tr><td>영국 고객 여부</td><td>−0.033</td><td>내려감</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 학습 고객 1,561명으로 학습한 <a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>의 표준화 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>. 절댓값이 큰 순서입니다.</p>
<p><a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 다른 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>를 고정했을 때의 관계입니다. 구매 금액의 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 수량을 모델에서 빼면 +0.157, 금액 하나만 넣으면 +0.203이 됩니다. 금액과 수량의 상관이 0.80이라 두 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>가 같은 정보를 나눠 가집니다.</p>
<p><a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 원인의 크기도 아닙니다. <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>가 가장 큰 구매한 달은 <a href="https://data-ganeum.com/columns/data-leakage/">24편</a>의 시간 순서 분할에서 정확도를 떨어뜨린 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>입니다. 학습 기간 안의 관계를 요약한 숫자이고, 그 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>를 바꾸면 재구매가 달라진다는 근거는 아닙니다.</p>
<blockquote><p><strong><a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 모델에 함께 넣은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>와 학습 기간에 따라 달라지는 값이고, <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>를 바꿨을 때의 효과를 말해 주지 않습니다.</strong></p></blockquote>

## 나가며

<ol>
<li>같은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>에서 <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>을 180일 구매액으로 바꾼 <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a> 문제는 <a class="term" href="#term-mae" data-tip="평균 절대 오차(mean absolute error): 예측한 숫자와 실제 숫자의 차이를 부호 없이 평균한 값.">평균 절대 오차</a> 576파운드로, 중앙값으로만 찍은 479파운드보다 컸습니다.</li>
<li><a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a> 모델은 확률을 내놓고 예 아니오는 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a>이 만듭니다. 재구매로 예측한 고객은 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a> 0.4에서 630명, 0.6에서 72명이었습니다.</li>
<li><a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 함께 넣은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>에 따라 달라집니다. 구매 금액의 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 여섯 개 모델에서 +0.054, 금액만 넣은 모델에서 +0.203이었습니다.</li>
</ol>

## 용어

<ul>
<li id="term-classification"><strong>분류(classification)</strong>: 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 지도학습 문제입니다.</li>
<li id="term-regression"><strong>회귀(regression)</strong>: 금액이나 횟수 같은 숫자를 맞히는 지도학습 문제입니다.</li>
<li id="term-logistic"><strong>로지스틱 회귀(logistic regression)</strong>: 피처에 계수를 곱해 더한 값을 0과 1 사이의 확률로 바꾸는 분류 모델입니다. 이름과 달리 범주를 맞히는 데 씁니다.</li>
<li id="term-threshold"><strong>기준값(threshold)</strong>: 예측 확률을 예와 아니오로 나누는 경계입니다. 확률이 이 값 이상이면 예로 예측합니다.</li>
<li id="term-coef"><strong>계수(coefficient)</strong>: 모델이 피처마다 학습한 숫자입니다. 부호는 방향, 크기는 그 피처가 확률을 움직이는 정도이며, 함께 넣은 피처에 따라 달라집니다.</li>
<li id="term-mae"><strong>평균 절대 오차(mean absolute error)</strong>: 예측한 숫자와 실제 숫자의 차이를 부호 없이 평균한 값입니다. 회귀의 성적을 재는 방법 가운데 하나입니다.</li>
<li id="term-feature"><strong>피처(feature)</strong>: 모델이 판단의 재료로 쓰는 열입니다.</li>
<li id="term-label"><strong>레이블(label)</strong>: 모델이 맞혀야 하는 열입니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
<li id="ref-2">Pedregosa, F. 외 (2011). Scikit-learn: Machine Learning in Python. <em>Journal of Machine Learning Research</em>, 12, 2825–2830.</li>
<li id="ref-3">Hastie, T., Tibshirani, R., &amp; Friedman, J. (2009). <em>The Elements of Statistical Learning</em> (2nd ed.). Springer.</li>
</ol>
<p class="refs">데이터는 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합쳐 고객 ID가 있는 행만 썼습니다. 취소 송장, 수량이 0 이하인 행, 단가가 0인 행은 제외했고 구매 한 번은 고객이 구매한 날짜 하루입니다. 고객은 2010년 6월 1일부터 2011년 5월 31일 사이에 처음 구매한 2,230명이고, 데이터 끝은 2011년 12월 9일, 관찰 일수는 최소 192일이라 180일 창은 전원 다 찼습니다. <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 여섯 개, <a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a> <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>, 학습 1,561명과 시험 669명의 분할(random_state=2026)은 20편과 같습니다. <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a> <a class="term" href="#term-label" data-tip="레이블(label): 모델이 맞혀야 하는 열.">레이블</a>은 첫 구매일을 뺀 뒤 180일 동안의 구매액 합계이고, <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a> 모델은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>를 표준화한 선형 <a class="term" href="#term-regression" data-tip="회귀(regression): 금액이나 횟수 같은 숫자를 맞히는 문제.">회귀</a>입니다. <a class="term" href="#term-classification" data-tip="분류(classification): 예와 아니오, 또는 몇 가지 범주 가운데 하나를 맞히는 문제.">분류</a> 모델은 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a>를 표준화한 <a class="term" href="#term-logistic" data-tip="로지스틱 회귀(logistic regression): 피처에 계수를 곱해 더한 값을 확률로 바꾸는 분류 모델.">로지스틱 회귀</a>이며 <a class="term" href="#term-coef" data-tip="계수(coefficient): 모델이 피처마다 학습한 숫자. 부호는 방향, 크기는 확률을 움직이는 정도.">계수</a>는 표준화한 <a class="term" href="#term-feature" data-tip="피처(feature): 모델이 판단의 재료로 쓰는 열.">피처</a> 기준입니다. 그림 2와 3에서 예측 확률과 실제 재구매율의 차이(가운데 네 구간에서 −7.0%p부터 +6.1%p)는 반올림 전 값으로 계산했습니다. 서두의 쿠폰 목록은 가상 상황이고, 목록에 없던 고객 10명 가운데 4명은 그림 4의 <a class="term" href="#term-threshold" data-tip="기준값(threshold): 예측 확률을 예와 아니오로 나누는 경계. 확률이 이 값 이상이면 예로 예측한다.">기준값</a> 0.5 행(322명 가운데 131명)입니다. 코드 실행 환경은 Python 3.12, scikit-learn 1.9.1, pandas 3.1.1, numpy 2.5.5, openpyxl 3.1.5입니다.</p>
