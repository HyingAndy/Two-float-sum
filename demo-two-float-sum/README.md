# Shewchuk’s Floating-Point Expansion 簡介

## 1. 問題背景
- 電腦的 **浮點數 (floating-point)** 在計算時會因 **有限精度** 造成誤差。  
- 對於需要高精度的演算法（例如計算幾何、科學模擬），單純使用 `double` 可能不夠準確。  
- **Jonathan Richard Shewchuk** 提出了一種方法：  
  - 用一組浮點數陣列 **(expansion)** 來表示一個高精度的實數。  
  - 每個元素都是浮點數，組合後能準確表達比單一浮點數更高的精度。  

---

## 2. 基本概念
- **Expansion**：一個浮點數陣列 `[x₁, x₂, ..., xₙ]`  
  - 元素由小到大排列 (誤差累積順序)。  
  - 總和代表一個高精度數值：  
    ```
    value = x₁ + x₂ + ... + xₙ
    ```
- **核心技巧**：  
  - 將每一步的浮點加法/乘法 **分解成主要結果 (high) 和誤差 (low)**。  
  - 把誤差保留下來，放進 expansion 中，避免精度流失。

## 3.環境架設
```npm install decimal.js```
