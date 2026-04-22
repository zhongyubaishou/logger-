# Logger 日志系统

## 简介

这是一个用 TypeScript 实现的 Logger 日志系统，提供统一的日志记录接口，支持多种日志级别和输出方式。

## 功能特点

- 支持四种日志等级：verbose、info、warning、error
- 提供统一的日志记录接口
- 支持控制台输出
- 预留文件输出接口（当前使用模拟实现）
- 可扩展的输出器架构

## 目录结构

```
src/
├── logger/
│   ├── types.ts           # 类型定义
│   ├── Logger.ts          # 核心 Logger 类
│   ├── index.ts           # 模块导出
│   └── outputs/
│       ├── Outputter.ts        # 输出器接口
│       ├── ConsoleOutputter.ts # 控制台输出器
│       └── FileOutputter.ts    # 文件输出器（模拟实现）
└── example.ts            # 使用示例
```

## 使用示例

### 基本用法

```typescript
import { Logger } from './logger';

const logger = new Logger();

logger.verbose('这是一条 verbose 级别日志');
logger.info('这是一条 info 级别日志');
logger.warning('这是一条 warning 级别日志');
logger.error('这是一条 error 级别日志');
```

### 自定义输出器

```typescript
import { Logger, FileOutputter, LogLevel } from './logger';

// 创建仅文件输出的 Logger
const fileLogger = new Logger([], LogLevel.INFO);
fileLogger.addOutputter(new FileOutputter('app.log'));

fileLogger.info('这条日志会输出到文件');
```

### 测试对象序列化

```typescript
import { Logger } from './logger';

const logger = new Logger();

const testObject = { name: '测试', value: 123, nested: { key: 'value' } };
logger.info(testObject); // 会自动序列化为 JSON 字符串
```

## 设计理念

1. **接口分离**：将日志输出与日志记录逻辑分离，通过 `Outputter` 接口定义输出行为。

2. **可扩展性**：采用依赖注入的方式，允许用户自定义输出器，轻松扩展到不同的输出目标。

3. **灵活性**：支持多输出器同时工作，可以同时输出到控制台和文件。

4. **类型安全**：使用 TypeScript 强类型，提供更好的代码提示和类型检查。

5. **等级控制**：通过设置最低日志级别，可以过滤掉不需要的日志。

## 未来扩展

### 文件输出实现

当前的 `FileOutputter` 使用模拟方法实现，未来可以：

1. 使用 Node.js 的 `fs` 模块实现真正的文件写入
2. 添加日志文件轮转功能，避免日志文件过大
3. 支持日志文件压缩和归档

### 其他扩展方向

1. **网络输出**：实现 `NetworkOutputter`，将日志发送到远程服务器

2. **数据库输出**：实现 `DatabaseOutputter`，将日志存储到数据库

3. **自定义格式**：支持自定义日志格式，如 JSON 格式或结构化日志

4. **异步输出**：对于文件和网络输出，实现异步写入，避免阻塞主线程

5. **日志级别动态调整**：支持运行时动态调整日志级别

## 开发说明

1. **安装依赖**：
   ```bash
   npm install
   ```

2. **编译 TypeScript**：
   ```bash
   npm run build
   ```

3. **运行示例**：
   ```bash
   node dist/example.js
   ```

## 注意事项

- 当前 `FileOutputter` 使用模拟实现，实际项目中需要替换为真实的文件写入逻辑
- 对于生产环境，建议根据实际需求配置适当的日志级别和输出方式