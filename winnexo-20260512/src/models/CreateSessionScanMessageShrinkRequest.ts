// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionScanMessageShrinkRequest extends $dara.Model {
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
   * The ID of the turn from which the candidate originates when confirming a credit skill candidate. You must also pass the target skill code.
   * 
   * @example
   * gen-01
   */
  confirmationTurnId?: string;
  /**
   * @remarks
   * The text content. This parameter cannot be empty and can contain up to 20,000 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Summarize the reasons by position
   */
  content?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserId. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials (winnexo_uid, source_uid, or user attribute code). Pass either this parameter or opsUserCode. If both are passed, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The IDs of accessible reference files. You can specify up to 20 IDs.
   * 
   * @example
   * ["file-01"]
   */
  referenceFileIdsShrink?: string;
  /**
   * @remarks
   * The idempotency key for the same submission, which must be 1 to 128 characters in length. Use the original value for retries and a new value for new operations.
   * 
   * This parameter is required.
   * 
   * @example
   * b67af4b4-23e9-4384-8bb1-1199fd2b67c4
   */
  requestKey?: string;
  /**
   * @remarks
   * The ordered text and skill reference segments. You can specify up to 100 segments.
   * 
   * @example
   * [{"type":"text","content":"Summarize the reasons by position"}]
   */
  segmentsShrink?: string;
  /**
   * @remarks
   * The codes of referenced skills. You can specify up to 20 codes, which must be consistent with the ordered reference segments.
   * 
   * @example
   * ["sales-report"]
   */
  skillCodesShrink?: string;
  /**
   * @remarks
   * The code of the skill to be analyzed. This parameter can be specified only for credit analysis.
   * 
   * @example
   * sales-report
   */
  targetSkillCode?: string;
  /**
   * @remarks
   * The execution ID of a scan, which is returned by the run operation or the execution record list.
   * 
   * This parameter is required.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If this parameter is not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      confirmationTurnId: 'confirmationTurnId',
      content: 'content',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      referenceFileIdsShrink: 'referenceFileIds',
      requestKey: 'requestKey',
      segmentsShrink: 'segments',
      skillCodesShrink: 'skillCodes',
      targetSkillCode: 'targetSkillCode',
      taskKey: 'taskKey',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      confirmationTurnId: 'string',
      content: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      referenceFileIdsShrink: 'string',
      requestKey: 'string',
      segmentsShrink: 'string',
      skillCodesShrink: 'string',
      targetSkillCode: 'string',
      taskKey: 'string',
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

