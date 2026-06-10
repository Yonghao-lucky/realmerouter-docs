## 一句话说明

**令牌负责鉴权；分组决定模型和倍率；余额或订阅决定扣费方式。**

> **"令牌"和"Token"的区别**：本文说的令牌是调用凭证（一把钥匙）；你在别处看到的"token 数量"是 LLM 处理文本的最小计费单位。两者含义不同，不要混淆。

## 四个核心概念

### 令牌：调用凭证

作用只有一个：**让请求能证明"这是你的账号在调用"。**

不管有没有余额、有没有订阅，发请求都需要令牌。它不等于余额，也不等于模型权限。

### 分组：决定模型和倍率

每个令牌绑定一个**分组**，分组决定两件事：

-   能调用哪些模型
-   按什么倍率计费

| 分组 | 适用模型 | 倍率 |
| --- | --- | --- |
| 0.2折分组 | GPT 系列（不包括 `gpt-image-2`） | 实际消耗 x 0.02 |
| 0.3折快速组 | GPT 系列（含 `gpt-image-2`），响应更快 | 实际消耗 x 0.03 |
| 0.5折分组 | Claude 系列 | 实际消耗 x 0.05 |
| 国产六折分组 | DeepSeek、Kimi 等国产模型 | 实际消耗 x 0.6 |
| 订阅套餐分组 | 套餐专用 | 不扣余额 |

> 分组和模型的支持关系以模型广场实际显示为准。

### 普通余额：按量扣费

充值后按模型价格和分组倍率扣费，适合用量不稳定、想先试用或按量控成本的场景。

### 订阅套餐：账号权益

开通后账号获得订阅权益，但**仍然需要令牌**。调用链路是：

1.  客户端用令牌发请求
2.  系统读取令牌所属分组
3.  结合账号权益判断如何处理

订阅和令牌不是二选一，而是两层不同职责。

## 额度、倍率和实际购买力

账户上显示的余额单位是**美元**，等于你实际充值的金额。

扣费公式：

```text
实际扣除 = 官方模型价格 × 分组倍率
```

举个例子：你用 0.2 折分组调 GPT，官方价格每百万 token 收 $15，那实际扣的就是：

```text
$15 × 0.02 = $0.30
```

这意味着你的 **实际购买力 = 账户余额 ÷ 倍率**。

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20720%20320%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Background%20--%3E%0A%20%20%3Crect%20x%3D%221%22%20y%3D%221%22%20width%3D%22718%22%20height%3D%22318%22%20rx%3D%2214%22%20fill%3D%22%23FAFAFA%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%0A%20%20%3C!--%20Title%20--%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2235%22%20text-anchor%3D%22middle%22%20font-size%3D%2215%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E4%BD%A0%E7%9A%84%E9%92%B1%E5%8C%85%EF%BC%9A%E6%98%BE%E7%A4%BA%E9%87%91%E9%A2%9D%20vs%20%E5%AE%9E%E9%99%85%E8%B4%AD%E4%B9%B0%E5%8A%9B%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Wallet%20icon%20area%20--%3E%0A%20%20%3Crect%20x%3D%2240%22%20y%3D%2255%22%20width%3D%22140%22%20height%3D%2290%22%20rx%3D%2210%22%20fill%3D%22%23DBEAFE%22%20stroke%3D%22%233B82F6%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22110%22%20y%3D%2285%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22bold%22%20fill%3D%22%231E40AF%22%3E%245%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22110%22%20y%3D%22110%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E%E9%92%B1%E5%8C%85%E4%BD%99%E9%A2%9D%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22110%22%20y%3D%22128%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E4%BD%A0%E5%85%85%E5%80%BC%E7%9A%84%E9%87%91%E9%A2%9D%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Multiply%20sign%20--%3E%0A%20%20%3Ctext%20x%3D%22210%22%20y%3D%2295%22%20text-anchor%3D%22middle%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%236B7280%22%3E%C3%97%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Rate%20--%3E%0A%20%20%3Crect%20x%3D%22240%22%20y%3D%2255%22%20width%3D%22120%22%20height%3D%2290%22%20rx%3D%2210%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22300%22%20y%3D%2285%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E50%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22300%22%20y%3D%22110%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E%E8%B4%AD%E4%B9%B0%E5%8A%9B%E5%80%8D%E6%95%B0%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22300%22%20y%3D%22128%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E1%20%C3%B7%200.02%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Equal%20sign%20--%3E%0A%20%20%3Ctext%20x%3D%22390%22%20y%3D%2295%22%20text-anchor%3D%22middle%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%236B7280%22%3E%3D%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Effective%20value%20--%3E%0A%20%20%3Crect%20x%3D%22420%22%20y%3D%2255%22%20width%3D%22260%22%20height%3D%2290%22%20rx%3D%2210%22%20fill%3D%22%23FEF3C7%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22550%22%20y%3D%2285%22%20text-anchor%3D%22middle%22%20font-size%3D%2228%22%20font-weight%3D%22bold%22%20fill%3D%22%2392400E%22%3E%24250%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22550%22%20y%3D%22110%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E%E7%AD%89%E6%95%88%E5%AE%98%E6%96%B9%E6%B6%88%E8%B4%B9%E9%A2%9D%E5%BA%A6%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22550%22%20y%3D%22128%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E5%AF%B9%E6%A0%87%E5%AE%98%E6%96%B9%20API%20%E7%9A%84%20%24250%20%E6%B6%88%E8%B4%B9%E9%87%8F%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Comparison%20table%20--%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22175%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E5%90%84%E5%88%86%E7%BB%84%E7%9A%84%E5%AE%9E%E9%99%85%E8%B4%AD%E4%B9%B0%E5%8A%9B%EF%BC%88%E9%92%B1%E5%8C%85%20%245%EF%BC%89%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Table%20header%20--%3E%0A%20%20%3Crect%20x%3D%2260%22%20y%3D%22190%22%20width%3D%22600%22%20height%3D%2230%22%20rx%3D%220%22%20fill%3D%22%23F3F4F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22170%22%20y%3D%22210%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E5%88%86%E7%BB%84%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22330%22%20y%3D%22210%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E5%80%8D%E7%8E%87%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22500%22%20y%3D%22210%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E7%AD%89%E6%95%88%E5%AE%98%E6%96%B9%E6%B6%88%E8%B4%B9%E9%A2%9D%E5%BA%A6%3C%2Ftext%3E%0A%0A%20%20%3C!--%200.2%E6%8A%98%20--%3E%0A%20%20%3Cline%20x1%3D%2260%22%20y1%3D%22220%22%20x2%3D%22660%22%20y2%3D%22220%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22170%22%20y%3D%22240%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E0.2%20%E6%8A%98%E5%88%86%E7%BB%84%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22330%22%20y%3D%22240%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E0.02%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22500%22%20y%3D%22240%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E%24250%3C%2Ftext%3E%0A%0A%20%20%3C!--%200.5%E6%8A%98%20--%3E%0A%20%20%3Cline%20x1%3D%2260%22%20y1%3D%22252%22%20x2%3D%22660%22%20y2%3D%22252%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22170%22%20y%3D%22272%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E0.5%20%E6%8A%98%E5%88%86%E7%BB%84%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22330%22%20y%3D%22272%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E0.05%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22500%22%20y%3D%22272%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E%24100%3C%2Ftext%3E%0A%0A%20%20%3C!--%20plus%20--%3E%0A%20%20%3Cline%20x1%3D%2260%22%20y1%3D%22284%22%20x2%3D%22660%22%20y2%3D%22284%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22170%22%20y%3D%22304%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%3E%E4%B8%89%E5%A4%A9%E5%A5%97%E9%A4%90(%244.1)%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22330%22%20y%3D%22304%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E4%B8%89%E5%A4%A9%E5%88%86%E7%BB%84(%E4%B8%93%E5%B1%9E%E5%88%86%E7%BB%84)%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22500%22%20y%3D%22304%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E%24300%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A)

### 和 Plus 对标

Plus 的月订阅大约对应官方价 $450 的 token 额度。按 0.02 倍率换算：

```text
$450 × 0.02 = $9    →  约 ¥65.7（按 7.3 汇率）
```

也就是说，**钱包充值 $9 左右就能获得和 Plus 一个月相当的 token 用量**。

## 最容易犯的错

**"我已经有令牌了，应该能调所有模型"** — 不成立。

决定调用是否成功的链路是：令牌 → 分组 → 模型是否支持 → 按倍率处理。

最常见的错误就是**令牌选错了分组**，导致模型明明存在但请求直接失败，报错通常是：

-   `No available channel for model ... under group ...`
-   group 相关错误

## 怎么查看模型支持哪些分组

建议放在创建令牌之前做。

1.  打开模型广场
2.  点击你要用的模型
3.  查看 **分组价格** 里的"分组"列

那一列出现的分组，才是这个模型支持的分组。如果你的令牌分组不在里面，先换模型或换分组。

## 实际消耗参考

> 以下为实际使用统计，Codex 中缓存命中率通常在90%多。

| 模型 | 每亿 Token 实际花费 | RMB |
| --- | --- | --- |
| `gpt-5.4` | ≈ $1 | ≈ ¥7.3 |
| `gpt-5.5` | ≈ $2 | ≈ ¥14.6 |

日常编码用 `gpt-5.4`，绝大多数场景够用，性价比最高。
