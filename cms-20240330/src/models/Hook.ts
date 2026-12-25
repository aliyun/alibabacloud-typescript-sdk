// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HookExecution extends $dara.Model {
  /**
   * @remarks
   * 重试后 Handler 返回值仍不合法时，按 allow 或 reject 处理。
   * 
   * @example
   * allow
   */
  failResult?: string;
  /**
   * @remarks
   * prompt 类型为提示词，bash 类型为 Bash 脚本，python3 类型为 Python 3 脚本，hint 类型为直接追加到上下文的文本；这四种类型必须提供非空 UTF-8 文本。
   * 
   * @example
   * 检查当前工具调用是否安全。
   */
  instruction?: string;
  /**
   * @remarks
   * 失败后的额外尝试次数，取值范围为 0–3 次。
   * 
   * @example
   * 0
   */
  maxRetry?: number;
  /**
   * @remarks
   * 超时范围为 1–30 秒，该 Hook 的全部尝试与等待共用此超时。
   * 
   * @example
   * 10
   */
  timeoutSeconds?: number;
  /**
   * @remarks
   * 仅支持 prompt、bash、python3 和 hint。
   * 
   * @example
   * prompt
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      failResult: 'failResult',
      instruction: 'instruction',
      maxRetry: 'maxRetry',
      timeoutSeconds: 'timeoutSeconds',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failResult: 'string',
      instruction: 'string',
      maxRetry: 'number',
      timeoutSeconds: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class Hook extends $dara.Model {
  /**
   * @example
   * false
   */
  debug?: boolean;
  /**
   * @example
   * 检查工具调用中的命令是否安全。
   */
  description?: string;
  /**
   * @remarks
   * 仅为 true 时执行；未配置时不启用。
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * 每个 Hook 仅处理一个事件。
   * 
   * @example
   * ToolStart
   */
  event?: string;
  /**
   * @remarks
   * 配置该 Hook 的同步执行、总超时、重试次数和非法返回值处理策略。
   */
  execution?: HookExecution;
  /**
   * @remarks
   * 为 true 时，Hook 调用事件不发送给前端，无论是否开启 debug。
   * 
   * @example
   * false
   */
  invisible?: boolean;
  /**
   * @remarks
   * 仅 ToolStart、ToolEnd 按实际工具名称精确匹配，支持 Read、Write、Bash、Edit 等工具名称，不支持通配符；空数组不限制工具，其他事件忽略此字段。
   * 
   * @example
   * ["Read","Write","Bash","Edit"]
   */
  match?: string[];
  /**
   * @remarks
   * 仅允许数字、英文字母、下划线和连字符，不能为空；同名 Hook 仍按列表顺序独立执行。
   * 
   * @example
   * command-guard
   */
  name?: string;
  /**
   * @example
   * v1
   */
  schemaVersion?: string;
  /**
   * @remarks
   * all 表示 Chat 和 Mission；chat 或 mission 表示仅对应场景生效。
   * 
   * @example
   * all
   */
  scope?: string;
  static names(): { [key: string]: string } {
    return {
      debug: 'debug',
      description: 'description',
      enable: 'enable',
      event: 'event',
      execution: 'execution',
      invisible: 'invisible',
      match: 'match',
      name: 'name',
      schemaVersion: 'schemaVersion',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      debug: 'boolean',
      description: 'string',
      enable: 'boolean',
      event: 'string',
      execution: HookExecution,
      invisible: 'boolean',
      match: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      schemaVersion: 'string',
      scope: 'string',
    };
  }

  validate() {
    if(this.execution && typeof (this.execution as any).validate === 'function') {
      (this.execution as any).validate();
    }
    if(Array.isArray(this.match)) {
      $dara.Model.validateArray(this.match);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

