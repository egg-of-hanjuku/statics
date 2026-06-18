# 情報確率統計 分布まとめ

1. **正規分布**
- 確率密度関数<br>
$p(x) = \dfrac{1}{\sqrt{2πσ^2}}\exp(-\dfrac{(x-μ)^2}{2σ^2})$
    >μ : 平均<br>
    >σ : 標準偏差

- 標準化正規分布<br>
$p(x) = \dfrac{1}{\sqrt{2π}}\exp(-\dfrac{x^2}{2})$
***
2. **一様分布**
- 離散一様分布<br>
$p(x) = \left\{
    \begin{aligned}
    &\frac{1}{b-a+1}& (a\le x\le b)\\
    &0 & (その他)
    \end{aligned}
\right.$<br><br>
$E[x] = \displaystyle\sum_{i=0}^{b-a} (a+i)\dfrac{1}{b-a+1}=\dfrac{a+b}{2}$<br><br>
$$
\begin{aligned} V[x] &= \displaystyle\sum_{i=0}^{b-a} (a+i-\dfrac{a+b}{2})^2\dfrac{1}{b-a+1}\\&=\dfrac{(b-a+1)^2-1}{12} \end{aligned}
$$

- 連続一様分布<br>
$p(x) = \left\{
    \begin{aligned}
    &\frac{1}{b-a}& (a\le x\le b)\\
    &0 & (その他)
    \end{aligned}
\right.$<br><br>
$E[x] = \displaystyle\int_{a}^{b} x\;\dfrac{1}{b-a}=\dfrac{a+b}{2}$<br><br>
$$
\begin{aligned} V[x] &= \displaystyle\int_{a}^{b} (x-\dfrac{a+b}{2})^2\;\dfrac{1}{b-a}\\&=\dfrac{(b-a)^2}{12} \end{aligned}
$$
<br><br>
$$
\begin{aligned} M_x(t)&=\displaystyle\int_{a}^{b}e^{tx}\;\dfrac{1}{b-a}\;dx\\
&=\dfrac{1}{b-a}\;\dfrac{1}{t}\;(e^{tb}-e^{ta})\\
&=\dfrac{e^{tb}-e^{ta}}{t(b-a)}
\end{aligned}
$$

> 積率母関数の微分はロピタルを用いる
***
3. **二項分布**<br>
    $$
    \left\{
    \begin{aligned}
    &成功：p\\
    &失敗：1-p\end{aligned}
    \right.
    $$
    の試行を独立に$n$回繰り返したとき、$x$回成功する確率の分布<br><br>
    $p(x)={}_n\mathrm{C}_x\;p^x(1-p)^{n-x}$<
***
4. **ポアソン分布**<br>
    $p(x)=\dfrac{λ^xe^{-λ}}{x!}$(確率質量)<br><br>
    $$
    \begin{aligned} M_x(t)&=\displaystyle\sum_{x=0}^{∞}e^{tx}\;\dfrac{λ^xe^{-λ}}{x!}\\
    &=e^{-λ}\displaystyle\sum_{x=0}^{∞}\;\dfrac{(e^tλ)^x}{x!}\\
    &後半がeのテイラー展開になっている\\
    &=e^{-λ}e^{(e^tλ)}\\
    &=\exp(λ\;(e^t-1))
    \end{aligned}
    $$
***
5. **指数分布**<br>
    単位時間中に平均$λ$回起こる事象が次に起こるまでの時間$x$が従う分布<br><br>
    $p(x)=λe^{-λx}\;(x\ge0)$
    <br><br>
    $$
    \begin{aligned} M_x(t)&=\displaystyle\int_{0}^{∞}e^{tx}\;λe^{-λx}\; dx\\
    &=λ\displaystyle\int_{0}^{∞}e^{(t-λ)x}\\
    &=λ\left[\dfrac{1}{t-λ}\;e^{(t-λ)x}\right]_{0}^{∞}\\
    &=-\dfrac{λ}{t-λ}\;(t-λ<0)\\
    &=\dfrac{λ}{λ-t}\;(λ-t>0)
    \end{aligned}
    $$
    <br><br>
    $E[X]=\dfrac{1}{λ}$<br><br>
    $V[X]=\dfrac{1}{λ^2}$
***
6. **ガンマ分布**<br>
    単位時間中に平均$λ$回起こる事象が$α$回起こるまでの時間$x$が従う分布<br><br>
    $p(x)=\dfrac{λ^α}{Γ(α)}x^{α-1}e^{-λx}\;(x\ge0)$
    <br><br>
    $$
    \begin{aligned} M_x(t)&=\displaystyle\int_{0}^{∞}e^{tx}\dfrac{λ^α}{Γ(α)}x^{α-1}e^{-λx}\; dx\\
    &=\dfrac{λ^α}{Γ(α)}\displaystyle\int_{0}^{∞}x^{α-1}e^{-(λ-t)x}\;dx\\
    &T=(λ-t)xと置換\\
    &x=\dfrac{T}{λ-t}\;,\;dx=\dfrac{dT}{λ-t}\\
    &=\dfrac{λ^α}{Γ(α)}\displaystyle\int_{0}^{∞}\dfrac{T^{α-1}}{(λ-t)^{α-1}}e^{-T}\;\dfrac{dT}{λ-t}\\
    &=\dfrac{λ^α}{Γ(α)\;(λ-t)^{α}}\displaystyle\int_{0}^{∞}T^{α-1}e^{-T}\;dT\\
    &=\dfrac{λ^α}{Γ(α)\;(λ-t)^{α}}Γ(α)\\
    &=\dfrac{λ^α}{(λ-t)^{α}}
    \end{aligned}
    $$
    <br><br>
    $E[X]=\dfrac{α}{λ}$<br><br>
    $V[X]=\dfrac{α}{λ^2}
    $
***
7. **カイ二乗分布**<br>
    正規分布に従うn個の確率変数$χ_1...χ_n$について、$Z=\displaystyle\sum_{i=1}^{n}χ_i^2$の従う分布
    >ガンマ分布の<br>$α=\frac{n}{2}$<br>$
    λ=\frac{1}{2}$<br>のとき

    $p(x)=\dfrac{x^{\frac{n}{2}-1}e^{-\frac{x}{2}}}{Γ(\dfrac{n}{2})\;2^{\frac{n}{2}}}\;(x\ge0)$<br><br>
    $E[X]=n$<br><br>
    $V[X]=2n$

