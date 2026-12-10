// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionRequest extends $dara.Model {
  /**
   * @remarks
   * 调用方为每次新建生成的幂等标识，1–128 个字符，禁止 U+0000–U+001F 和 U+007F。同一次创建重试须沿用。
   * 
   * This parameter is required.
   * 
   * @example
   * create-login-001
   */
  clientToken?: string;
  /**
   * @remarks
   * 会话的新任务使用的模型档位。省略时采用当前部署的默认档位。
   * 
   * @example
   * fast
   */
  modelTier?: string;
  /**
   * @remarks
   * 模型档位下的思考选项。省略时采用该档默认值，可用组合由当前部署决定。
   * 
   * @example
   * high
   */
  thinkingOption?: string;
  /**
   * @remarks
   * 用户输入的非空白会话标题。创建时省略则采用默认标题。
   * 
   * @example
   * 登录测试
   */
  title?: string;
  /**
   * @remarks
   * 从授权工作空间配置或 ListWorkspaces 取得的 UUID。
   * 
   * This parameter is required.
   * 
   * @example
   * 10508330-906a-4b02-94e8-665fe94085a1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      modelTier: 'ModelTier',
      thinkingOption: 'ThinkingOption',
      title: 'Title',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      modelTier: 'string',
      thinkingOption: 'string',
      title: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

