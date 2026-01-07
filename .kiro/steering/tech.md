# Technology Stack

## Architecture

**モジュラーアーキテクチャ**: 独立したコンポーネントによる疎結合設計。各コンポーネントが単一の責務を持ち、統合レイヤーで全体オーケストレーションを実現。

## Core Technologies

- **Language**: TypeScript 5.0+ (strict mode)
- **Runtime**: Node.js 18+ 
- **Testing**: Vitest 4.0+ with coverage
- **Infrastructure**: @wordpress/env 10.37+ (Docker-based)

## Key Libraries

- **@wordpress/env**: WordPress環境の自動構築基盤
- **vitest**: 高速テストランナーとカバレッジ

## Development Standards

### Type Safety
- TypeScript strict mode enabled
- Result<T, E> パターンによるエラーハンドリング型安全性
- インターフェース駆動設計による契約明確化

### Code Quality
- Test-Driven Development (TDD) 必須
- 157個の包括的テストケースによる品質保証
- 依存注入パターンによるテスタビリティ確保

### Testing
- Vitest による単体・統合テスト
- モックを活用した分離テスト
- 全コンポーネントの網羅的テストカバレッジ

## Development Environment

### Required Tools
- Node.js 18.0.0+
- npm 8.0.0+
- Docker Desktop/Engine
- 2GB+ disk space

### Common Commands
```bash
# Dev: npm run dev
# Build: npm run build  
# Test: npm test
# Coverage: npm run test:coverage
```

## Key Technical Decisions

**Result<T, E> パターン**: 例外処理の代わりに型安全なエラーハンドリングで予測可能な動作を実現

**コンポーネント分離**: 前提条件検証、設定管理、環境オーケストレーション、開発ワークフロー、セキュリティ管理を独立コンポーネントとして実装

**システム統合レイヤー**: SystemIntegratorによる全コンポーネントの統合と高レベルAPIの提供

**ESM採用**: package.json type:"module"による現代的なJavaScriptモジュールシステム

---
_Document standards and patterns, not every dependency_