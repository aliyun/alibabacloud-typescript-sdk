// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSessionRunInputShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 每条新补充使用新的不透明字符串，1–160 字符，首尾无空白。同一次补充重试时沿用原值，支持 msg-UUID。含 U+0000–U+001F、U+007F 控制字符或会触发脱敏的凭证内容时返回 InvalidParameter。
   * 
   * This parameter is required.
   * 
   * @example
   * msg-9f151528-79cc-48d6-9ea3-004fb2437235
   */
  inputId?: string;
  /**
   * @remarks
   * 最多 10 项。每项传 KnowledgeBaseId，另从 FileId 或 DirectoryPath 中恰选一项。
   */
  knowledgeRefsShrink?: string;
  /**
   * @remarks
   * 本次补充消息，只传用户输入的 Text。
   * 
   * This parameter is required.
   */
  messageShrink?: string;
  /**
   * @remarks
   * 调用方为一轮生成并保存的 UUID。按该轮查询、取消或重试时复用。
   * 
   * This parameter is required.
   * 
   * @example
   * 51c15571-98e4-432f-879a-b9a6dd7af590
   */
  runId?: string;
  /**
   * @remarks
   * CreateSession 返回的 Data.SessionId。
   * 
   * This parameter is required.
   * 
   * @example
   * 65b027f1-b896-4ca8-aabb-0c97be3592df
   */
  sessionId?: string;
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
      inputId: 'InputId',
      knowledgeRefsShrink: 'KnowledgeRefs',
      messageShrink: 'Message',
      runId: 'RunId',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputId: 'string',
      knowledgeRefsShrink: 'string',
      messageShrink: 'string',
      runId: 'string',
      sessionId: 'string',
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

