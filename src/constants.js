// src/constants.js

// 1. 导入我们刚刚创建的 ABI 文件
import MiningDAppABI_JSON from './abi/MiningDApp.json';
import MiningTokenABI_JSON from './abi/MiningToken.json';

// 2. ------------------ ⚠️ 请在这里修改 ------------------

// 替换成你部署的 MiningDApp (V5) 合约地址
export const DAPP_CONTRACT_ADDRESS = "0x89522832Fd312E5223705e0360B3fEB3c8b2bCfc"; 

// 替换成你部署的 MiningToken 合约地址
export const TOKEN_CONTRACT_ADDRESS = "0x4Ba70ebB85d295E236A0dc6C0A6Bf626F009c111";

// 这是你合约中设置的激活费 (0.01 BNB)
export const ACTIVATION_FEE_ETH = "0.01";

// -----------------------------------------------------

// 3. 导出 ABI 供 DApp 使用
// (注意：Remix 导出的完整 JSON 里，abi 字段才是我们真正要的)
export const DAPP_CONTRACT_ABI = MiningDAppABI_JSON.abi || MiningDAppABI_JSON;
export const TOKEN_CONTRACT_ABI = MiningTokenABI_JSON.abi || MiningTokenABI_JSON;

/*
* 解释一下 `|| MiningDAppABI_JSON`:
* 有些编译器 (像 Hardhat) 导出的 JSON 结构是 { "abi": [...] }
* 有些编译器 (像 Remix 的 "Copy ABI" 按钮) 导出的直接是 [...]
* 这行代码确保两种情况都能正确工作。
*/