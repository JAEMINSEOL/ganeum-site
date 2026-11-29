---
title: "데이터 분석을 맡기기 전에 준비할 것"
description: "열 이름, 기간, 질문을 정리하는 체크리스트"
date: 2026-11-17T00:00:00+09:00
tags: ["분석 의뢰", "데이터 사전", "체크리스트", "데이터 준비"]
draft: false
---
<blockquote><p><strong>분석 의뢰서에 결정할 질문, 열 이름의 뜻, 기간과 단위, 알고 있는 사건 네 가지만 적어 두면, 분석자가 파일을 열고 되묻는 데 쓰는 첫 하루를 아낄 수 있습니다.</strong></p></blockquote>

## 들어가며

<p>매출 파일을 보내드리니 인사이트를 뽑아 달라는 메일과 함께 107만 행짜리 엑셀 파일이 옵니다. 열 이름은 Invoice, StockCode, Quantity, Price, Customer ID처럼 시스템에서 내려받은 그대로입니다. 분석자가 파일을 열면 분석보다 먼저 질문이 생깁니다.</p>
<p><strong>데이터를 맡기기 전에 무엇을 적어 두어야 할까요?</strong></p>
<p>공개된 소매 거래 파일을 분석자가 처음 여는 순간 무엇을 되묻게 되는지 실제로 세어 보고, 그 질문이 생기지 않도록 의뢰서에 미리 적을 네 가지를 정리합니다. 마지막에 한 장짜리 체크리스트로 묶습니다.</p>

## 파일을 열면 분석자는 다섯 가지를 되묻습니다

<p>영국 온라인 소매점의 2년치 거래 파일을 예로 들겠습니다. 열이 8개, 행이 1,067,371개입니다. 분석자가 첫 10분 동안 돌리는 확인 코드와 그 결과가 그림 1입니다. 다섯 항목 모두 파일만 봐서는 뜻을 알 수 없고, 보낸 사람에게 물어야 합니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>확인한 것</th><th>실측</th><th>보낸 사람에게 묻게 되는 것</th></tr></thead>
<tbody>
<tr><td>고객 ID가 비어 있는 행</td><td>22.8% (매출의 13.7%)</td><td>비회원 구매인지, 적재 누락인지. 고객당 지표에서 빼도 되는지</td></tr>
<tr><td>모든 열이 완전히 같은 행</td><td>34,335건</td><td>같은 품목을 두 번 담은 것인지, 파일을 합치다 겹친 것인지</td></tr>
<tr><td>송장 번호가 C로 시작하는 행</td><td>19,494건</td><td>취소인지 환불인지, 원래 주문과 어떻게 잇는지</td></tr>
<tr><td>수량이 음수인데 취소 송장이 아닌 행</td><td>3,457건</td><td>재고 조정인지 파손 처리인지. 매출에서 빼야 하는지</td></tr>
<tr><td>단가가 0인 행</td><td>6,202건 (98.9%는 고객 ID도 없음)</td><td>증정인지 오류인지. 판매 수량에 넣어야 하는지</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 1. 소매 거래 파일 1,067,371행을 처음 열었을 때 나온 확인 결과. 전부 파일 안에 답이 없는 항목입니다.</p>
<details class="code"><summary>검증 코드 보기</summary>

```python
import pandas as pd

d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values(), ignore_index=True)
print("열 이름:", list(d.columns))
print(f"행 수 {len(d):,}, 기간 {d.InvoiceDate.min():%Y-%m-%d} ~ {d.InvoiceDate.max():%Y-%m-%d}")
print("비어 있는 비율(%):", (d.isna().mean() * 100).round(1).to_dict())
print(f"완전히 같은 행 {d.duplicated().sum():,}건")
cancel = d.Invoice.astype(str).str.startswith("C")
print(f"취소 송장 {cancel.sum():,}건, 수량 음수 {(d.Quantity < 0).sum():,}건, 단가 0 {(d.Price == 0).sum():,}건")
# 열 이름: ['Invoice', 'StockCode', 'Description', 'Quantity', 'InvoiceDate', 'Price', 'Customer ID', 'Country']
# 행 수 1,067,371, 기간 2009-12-01 ~ 2011-12-09
# 비어 있는 비율(%): {'Invoice': 0.0, 'StockCode': 0.0, 'Description': 0.4, 'Quantity': 0.0, 'InvoiceDate': 0.0, 'Price': 0.0, 'Customer ID': 22.8, 'Country': 0.0}
# 완전히 같은 행 34,335건
# 취소 송장 19,494건, 수량 음수 22,950건, 단가 0 6,202건
```

</details>
<p>다섯 가지 중 어느 하나를 다르게 처리하면 결과가 달라집니다. 고객 ID가 없는 행을 빼면 매출의 13.7%가 사라지고, 취소 송장을 구매로 세면 취소된 품목 1만 9천여 줄이 구매로 들어갑니다. 분석자가 임의로 정하면 의뢰한 사람이 생각한 숫자와 다른 숫자가 나오고, 물어서 정하면 답이 올 때까지 분석이 멈춥니다.</p>
<blockquote><p><strong>의뢰서에 답이 없으면 분석자는 파일을 열자마자 되묻고, 답이 올 때까지 분석은 시작되지 않습니다. 되묻는 항목은 파일마다 비슷해서 미리 적을 수 있습니다.</strong></p></blockquote>

## 질문은 결정이 보이게 적습니다

<p>첫 번째로 적을 것은 질문입니다. 인사이트를 뽑아 달라는 요청에는 분석자가 어느 지표를 봐야 할지 정할 근거가 없습니다. 같은 파일로 나라별 매출을 볼 수도 있고 고객별 재구매를 볼 수도 있어서, 분석자는 둘 중 하나를 짐작으로 고르게 됩니다.</p>
<p>질문은 이 결과로 무엇을 결정할지가 보이게 적습니다. 결정이 적혀 있으면 지표와 비교 기준과 기간이 따라 나옵니다. 결정이 없으면 보고서는 나와도 쓰이지 않습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>이렇게 오면</th><th>이렇게 적으면</th><th>분석자가 정할 수 있는 것</th></tr></thead>
<tbody>
<tr><td>인사이트를 뽑아 주세요</td><td>다음 분기 광고비를 어느 나라에 더 쓸지 정하려 합니다. 나라별로 신규 고객 한 명이 1년 안에 얼마나 사는지 알고 싶습니다</td><td>지표: 나라별 신규 고객당 12개월 구매액. 기간: 2010년 신규 고객</td></tr>
<tr><td>재구매율을 알려 주세요</td><td>첫 구매 뒤 재구매 쿠폰을 보낼 시점을 정하려 합니다. 첫 구매 뒤 며칠 안에 두 번째 구매가 몰리는지 알고 싶습니다</td><td>지표: 첫 구매 뒤 두 번째 구매까지의 일수 분포. 단위: 고객</td></tr>
<tr><td>매출이 왜 떨어졌는지 봐 주세요</td><td>2011년 1월 매출이 전월보다 줄었습니다. 고객 수가 준 것인지 고객당 구매액이 준 것인지 가르고 싶습니다</td><td>지표: 월별 활성 고객 수와 고객당 구매액. 비교: 2010년 12월 대 2011년 1월</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 2. 같은 파일에 대한 세 가지 요청. 오른쪽 열은 결정이 적혀 있을 때 분석자가 바로 정할 수 있는 것입니다.</p>
<blockquote><p><strong>질문에는 이 결과로 무엇을 결정할지가 들어가야 합니다. 결정이 적혀 있으면 지표와 비교 기준과 기간이 따라 나옵니다.</strong></p></blockquote>

## 열 이름마다 뜻과 단위를 적습니다

<p>두 번째로 적을 것은 열의 뜻입니다. 열 이름, 뜻, 단위, 특수한 값의 의미를 적은 표를 <a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a>이라고 부릅니다. 길 필요는 없고, 그림 1에서 분석자가 되물었던 항목이 전부 들어가면 됩니다.</p>
<p>그림 3은 예시 파일의 열 8개를 <a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a>으로 적은 것입니다. 열 이름만 보면 알 것 같은 Price도 세금 포함 여부와 통화를 적어야 하고, InvoiceDate는 어느 시간대의 시각인지 적어야 합니다. <a class="term" href="#term-missing" data-tip="결측(missing value): 있어야 할 값이 비어 있는 것. 원래 없는 값인지 누락인지에 따라 처리가 다르다.">결측</a>이 있을 수 있는 열은 비어 있는 이유를 적습니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>열</th><th>뜻</th><th>단위, 형식</th><th>특수한 값</th></tr></thead>
<tbody>
<tr><td>Invoice</td><td>송장 번호. 한 번의 주문</td><td>6자리 번호</td><td>C로 시작하면 취소 송장. 원래 주문 번호와는 연결되지 않음</td></tr>
<tr><td>StockCode</td><td>상품 코드</td><td>5자리 번호와 변형 접미사</td><td>POST(배송비), D(할인), M(수동 입력)처럼 상품이 아닌 코드가 섞여 있음</td></tr>
<tr><td>Description</td><td>상품명</td><td>영문</td><td>0.4%는 비어 있음(코드만 있는 행)</td></tr>
<tr><td>Quantity</td><td>수량</td><td>개</td><td>음수는 취소 또는 재고 조정. 취소가 아닌 음수 3,457건은 조정</td></tr>
<tr><td>InvoiceDate</td><td>주문 시각</td><td>영국 현지 시각, 분 단위</td><td>마지막 날 2011-12-09는 하루가 다 담기지 않음</td></tr>
<tr><td>Price</td><td>단가</td><td>파운드, 세전</td><td>0은 증정 또는 오류. 매출 계산에서 제외</td></tr>
<tr><td>Customer ID</td><td>회원 번호</td><td>5자리 번호</td><td>비어 있으면 비회원 구매. 고객당 지표에서는 제외</td></tr>
<tr><td>Country</td><td>국가</td><td>영문 국가명</td><td>배송지 기준. 결제지가 아님</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 3. 예시 파일의 <a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a>. 특수한 값 열의 해석은 설명을 위해 의뢰자가 적었다고 가정한 예시이고, 원본 데이터셋 설명에는 일부만 있습니다.</p>
<p>이 표가 있으면 그림 1의 질문 다섯 개가 전부 사라집니다. 분석자는 비어 있는 고객 ID를 비회원으로 처리하고, 취소 송장을 구매에서 빼고, 단가 0을 매출에서 제외한 채 바로 계산을 시작할 수 있습니다.</p>
<blockquote><p><strong><a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a>은 열 이름, 뜻, 단위, 특수한 값 네 칸이면 됩니다. 비어 있는 값과 음수와 0의 의미가 적혀 있어야 분석자가 임의로 정하지 않습니다.</strong></p></blockquote>

## 기간과 단위와 알고 있는 사건을 적습니다

<p>세 번째로 적을 것은 기간과 단위입니다. 파일에 담긴 기간과 분석하고 싶은 기간은 다를 수 있습니다. 예시 파일은 2009년 12월 1일부터 2011년 12월 9일까지인데, 마지막 달은 9일치뿐이라 월별 비교에 넣으면 12월이 급락한 것처럼 보입니다.</p>
<p>단위는 한 행이 무엇인지입니다. 예시 파일은 한 행이 송장 하나가 아니라 송장 안의 품목 한 줄입니다. 이것을 모르고 행 수를 주문 수로 세면 주문이 실제보다 몇 배 많게 나옵니다. 고객, 주문, 품목 중 어느 단위로 세어야 하는지는 질문에서 따라 나오지만, 파일의 행이 어느 단위인지는 보낸 사람만 압니다.</p>
<p>네 번째로 적을 것은 그 기간에 있었던 일입니다. 가격 인상, 프로모션, 시스템 교체, 로그가 끊긴 구간은 파일에 적혀 있지 않습니다. 분석자가 그래프에서 튀는 지점을 찾아 사건을 추측하는 것보다, 의뢰자가 날짜와 함께 적어 주는 쪽이 빠르고 정확합니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>적을 것</th><th>예시 파일에서는</th><th>안 적으면 생기는 일</th></tr></thead>
<tbody>
<tr><td>파일의 기간과 분석 대상 기간</td><td>파일 2009-12-01 ~ 2011-12-09, 분석은 2010년과 2011년 1월부터 11월</td><td>9일치뿐인 2011년 12월이 급락으로 보임</td></tr>
<tr><td>시각의 시간대</td><td>영국 현지 시각</td><td>일별 집계에서 날짜 경계가 어긋남</td></tr>
<tr><td>한 <a class="term" href="#term-grain" data-tip="행의 단위(grain): 표의 한 행이 무엇 하나를 나타내는지. 고객, 주문, 품목, 하루 중 하나.">행의 단위</a></td><td>송장 안의 품목 한 줄</td><td>행 수를 주문 수로 잘못 셈</td></tr>
<tr><td>같은 사람을 잇는 열</td><td>Customer ID. 비회원은 이을 수 없음</td><td>비회원 22.8%를 포함할지 분석자가 임의로 정함</td></tr>
<tr><td>그 기간의 사건</td><td>(예시) 2011년 9월 배송비 인상, 2010년 12월 둘째 주 시스템 교체로 이틀 누락</td><td>사건을 효과로, 누락을 하락으로 읽음</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 4. 기간, 단위, 사건으로 적을 것. 사건 행의 날짜는 설명을 위해 만든 예시입니다.</p>
<blockquote><p><strong>기간은 파일의 기간과 분석 대상 기간을 나누어 적고, 한 행이 무엇인지와 그 기간에 있었던 일을 날짜와 함께 적습니다.</strong></p></blockquote>

## 체크리스트 한 장

<p>네 가지를 한 장으로 묶으면 그림 5입니다. 전부 채우지 않아도 됩니다. 모르는 칸은 모른다고 적으면 분석자가 그 칸부터 확인합니다. 비어 있는 칸과 모른다고 적힌 칸은 분석자에게 다르게 읽힙니다.</p>
<div class="table-scroll">
<table>
<thead><tr><th>칸</th><th>적을 것</th></tr></thead>
<tbody>
<tr><td>1. 결정</td><td>이 결과로 무엇을 정하는지 한 문장</td></tr>
<tr><td>2. 질문</td><td>어느 지표를 무엇과 비교하고 싶은지</td></tr>
<tr><td>3. <a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a></td><td>열마다 뜻, 단위, 특수한 값(비어 있음, 음수, 0, 코드)</td></tr>
<tr><td>4. 한 <a class="term" href="#term-grain" data-tip="행의 단위(grain): 표의 한 행이 무엇 하나를 나타내는지. 고객, 주문, 품목, 하루 중 하나.">행의 단위</a></td><td>고객, 주문, 품목, 일자 중 무엇인지</td></tr>
<tr><td>5. 기간</td><td>파일의 기간과 분석 대상 기간, 시간대</td></tr>
<tr><td>6. 같은 사람을 잇는 열</td><td>있는지, 비어 있으면 왜인지</td></tr>
<tr><td>7. 그 기간의 사건</td><td>가격 변경, 프로모션, 시스템 교체, 누락 구간을 날짜와 함께</td></tr>
<tr><td>8. 이미 아는 숫자</td><td>월 매출이나 고객 수처럼 결과와 맞춰 볼 수 있는 값 하나</td></tr>
</tbody>
</table>
</div>
<p class="caption">그림 5. 분석을 맡기기 전 체크리스트. 8번은 분석자가 파일을 제대로 읽었는지 맞춰 보는 기준이 됩니다.</p>
<p>8번은 작지만 중요합니다. 의뢰자가 알고 있는 지난달 매출 한 줄이 있으면, 분석자는 자기가 계산한 값과 맞춰 보고 취소와 비회원과 단가 0을 의뢰자와 같은 방식으로 처리했는지 확인할 수 있습니다.</p>
<blockquote><p><strong>체크리스트 8칸 중 모르는 칸은 모른다고 적습니다. 비어 있는 칸과 모른다고 적힌 칸은 분석자에게 다르게 읽힙니다.</strong></p></blockquote>

## 나가며

<ol>
<li>107만 행짜리 파일을 열면 분석자는 비어 있는 고객 ID 22.8%, <a class="term" href="#term-duplicate" data-tip="중복(duplicate): 같은 내용의 행이 두 번 이상 있는 것. 실제로 두 번 일어난 일인지 겹친 것인지는 파일만으로 알 수 없다.">중복</a> 34,335건, 취소 송장의 행 19,494건, 음수 수량, 단가 0의 뜻을 되묻습니다. 답이 올 때까지 분석은 시작되지 않습니다.</li>
<li>의뢰서에는 결정이 보이는 질문, 열마다 뜻과 단위와 특수한 값을 적은 <a class="term" href="#term-dictionary" data-tip="데이터 사전(data dictionary): 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표. 파일과 함께 보내는 설명서.">데이터 사전</a>, 기간과 한 <a class="term" href="#term-grain" data-tip="행의 단위(grain): 표의 한 행이 무엇 하나를 나타내는지. 고객, 주문, 품목, 하루 중 하나.">행의 단위</a>, 그 기간의 사건을 적습니다.</li>
<li>이미 아는 숫자 하나를 함께 보내면 분석자가 파일을 의뢰자와 같은 방식으로 읽었는지 맞춰 볼 수 있습니다.</li>
</ol>
<p>가늠에 분석을 맡기실 때도 이 체크리스트를 채워 보내 주시면 됩니다. 의뢰 안내는 <a href="https://data-ganeum.com/request/">의뢰 페이지</a>에 있습니다.</p>

## 용어

<ul>
<li id="term-dictionary"><strong>데이터 사전(data dictionary)</strong>: 열마다 이름, 뜻, 단위, 특수한 값의 의미를 적은 표입니다. 파일과 함께 보내는 설명서 역할을 합니다.</li>
<li id="term-grain"><strong>행의 단위(grain)</strong>: 표의 한 행이 무엇 하나를 나타내는지입니다. 고객 한 명, 주문 한 건, 품목 한 줄, 하루 중 하나이고, 행 수를 세기 전에 알아야 합니다.</li>
<li id="term-missing"><strong>결측(missing value)</strong>: 있어야 할 값이 비어 있는 것입니다. 원래 없는 값인지(비회원의 회원 번호) 누락된 값인지에 따라 처리가 달라집니다.</li>
<li id="term-duplicate"><strong>중복(duplicate)</strong>: 같은 내용의 행이 두 번 이상 있는 것입니다. 실제로 두 번 일어난 일인지 적재 과정에서 겹친 것인지는 파일만으로 알 수 없습니다.</li>
</ul>

## 참고

<ol>
<li id="ref-1">Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5CG6D</li>
</ol>
<p class="refs">그림 1과 3, 4의 실측은 Chen, D. (2012). Online Retail II [Dataset]. UCI Machine Learning Repository, https://doi.org/10.24432/C5CG6D (CC BY 4.0)의 원본 파일 두 시트를 합친 1,067,371행에서 계산했습니다. 그림 3의 특수한 값 해석과 그림 4의 사건 날짜는 설명을 위해 만든 예시이며, 데이터셋 설명에 있는 내용은 취소 송장의 C 표기와 비회원의 고객 ID <a class="term" href="#term-missing" data-tip="결측(missing value): 있어야 할 값이 비어 있는 것. 원래 없는 값인지 누락인지에 따라 처리가 다르다.">결측</a>뿐입니다. 서두의 의뢰 메일은 가상 예시입니다. 코드 실행 환경은 Python 3.12, pandas 3.1.1, openpyxl 3.1.5입니다.</p>
