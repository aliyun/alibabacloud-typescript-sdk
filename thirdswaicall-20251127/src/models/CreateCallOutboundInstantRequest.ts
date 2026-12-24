// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCallOutboundInstantRequest extends $dara.Model {
  /**
   * @example
   * 13800138000
   */
  calledNumber?: string;
  /**
   * @example
   * 057188888888
   */
  callerNumber?: string;
  /**
   * @example
   * abc123***
   */
  callerUacAccountId?: string;
  /**
   * @example
   * 1ab92c
   */
  currentWorkspaceCode?: string;
  /**
   * @example
   * abc123***
   */
  currentWorkspaceId?: string;
  /**
   * @example
   * line_001
   */
  customerLineCode?: string;
  /**
   * @example
   * 张三
   */
  customerName?: string;
  /**
   * @example
   * false
   */
  encryptCall?: boolean;
  /**
   * @example
   * dsadas12312
   */
  outBizId?: string;
  /**
   * @example
   * {"start":"2220"}
   */
  promptVariables?: string;
  /**
   * @example
   * 132
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      calledNumber: 'CalledNumber',
      callerNumber: 'CallerNumber',
      callerUacAccountId: 'CallerUacAccountId',
      currentWorkspaceCode: 'CurrentWorkspaceCode',
      currentWorkspaceId: 'CurrentWorkspaceId',
      customerLineCode: 'CustomerLineCode',
      customerName: 'CustomerName',
      encryptCall: 'EncryptCall',
      outBizId: 'OutBizId',
      promptVariables: 'PromptVariables',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      calledNumber: 'string',
      callerNumber: 'string',
      callerUacAccountId: 'string',
      currentWorkspaceCode: 'string',
      currentWorkspaceId: 'string',
      customerLineCode: 'string',
      customerName: 'string',
      encryptCall: 'boolean',
      outBizId: 'string',
      promptVariables: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

