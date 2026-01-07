# Project Structure

## Organization Philosophy

**ドメイン駆動アーキテクチャ**: 機能領域ごとにコンポーネントを分離し、各コンポーネントが明確な責務を持つ。実装とテストを並置してメンテナビリティを向上。

## Directory Patterns

### Core Implementation (`/src/`)
**Location**: `/src/`  
**Purpose**: TypeScriptによるメインロジック実装  
**Example**: `prerequisite-validator.ts`, `system-integrator.ts`

### Test Files (`/src/*.test.ts`)
**Location**: `/src/`  
**Purpose**: 実装ファイルと並置されたTDD形式のテストファイル  
**Example**: `prerequisite-validator.test.ts`, `system-integrator.test.ts`

### WordPress Theme (`/wp-theme/`)
**Location**: `/wp-theme/`  
**Purpose**: 開発テスト用のWordPressテーマファイル  
**Example**: `index.php`, `style.css`

### Configuration Root
**Location**: `/`  
**Purpose**: プロジェクト設定とエントリーポイント  
**Example**: `package.json`, `vitest.config.ts`, `README.md`

## Naming Conventions

- **Files**: kebab-case with clear domain prefix (`prerequisite-validator.ts`, `environment-orchestrator.ts`)
- **Classes**: PascalCase with descriptive suffix (`PrerequisiteValidatorImpl`, `SystemIntegratorImpl`)
- **Interfaces**: PascalCase domain interfaces (`SystemIntegrator`, `PerformanceMonitor`)
- **Test Files**: Implementation file + `.test.ts` suffix

## Import Organization

```typescript
// Type imports from shared types
import type { SystemIntegrator, Result } from './types.js';

// Implementation imports with explicit .js extension (ESM)
import { PrerequisiteValidatorImpl } from './prerequisite-validator.js';
```

**Path Aliases**:
- `@/`: Maps to `./src` (configured in vitest.config.ts)

## Code Organization Principles

**責務の分離**: 各コンポーネント（検証、設定、オーケストレーション、ワークフロー、セキュリティ、統合テスト、システム統合）が独立した機能領域を担当

**統合パターン**: SystemIntegratorが全コンポーネントを依存注入で統合し、高レベルAPIを提供

**型安全性**: types.tsでの一元的な型定義によりコンポーネント間契約の明確化

**並置テスト**: 実装ファイルとテストファイルを同じディレクトリに配置してメンテナビリティを向上

---
_Document patterns, not file trees. New files following patterns shouldn't require updates_