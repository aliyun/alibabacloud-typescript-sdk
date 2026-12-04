// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RecommendNextActionsRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If this parameter is passed, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The extraction instruction.
   * 
   * @example
   * Recommend only next steps related to data analysis
   */
  customPrompt?: string;
  /**
   * @remarks
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The output type: conversation, skill, or task.
   * 
   * @example
   * followUpOnly
   */
  outputType?: string;
  /**
   * @remarks
   * The number of recent messages used to assemble the contextual information.
   * 
   * @example
   * 10
   */
  recentMessageCount?: number;
  /**
   * @remarks
   * The session ID used for filtering. If specified, all Active and Expired status information associated with this session is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. For winnexo-cli, pass this parameter explicitly by using --tenant-id.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      customPrompt: 'customPrompt',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      outputType: 'outputType',
      recentMessageCount: 'recentMessageCount',
      sessionId: 'sessionId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      customPrompt: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      outputType: 'string',
      recentMessageCount: 'number',
      sessionId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

