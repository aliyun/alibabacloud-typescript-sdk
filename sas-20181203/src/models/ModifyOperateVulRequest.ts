// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyOperateVulRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You must use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values: **true**: only prechecks the request and does not perform the actual operation; **false**: performs the actual operation.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The source identifier of the request. Set the value to **sas**.
   * 
   * @example
   * sas
   */
  from?: string;
  /**
   * @remarks
   * The information about the vulnerabilities to be processed. This parameter is in JSON format and contains the following fields:
   * 
   * - **name**: The name of the vulnerability.
   * - **uuid**: The UUID of the server where the vulnerability exists.
   * - **tag**: The tag of the vulnerability. Valid values:
   *     - **oval**: Linux software vulnerability.
   *     - **system**: Windows system vulnerability.
   *     - **cms**: Web-CMS vulnerability.
   * 
   * > For other vulnerability types, you can call the [DescribeVulList](~~DescribeVulList~~) operation to obtain the vulnerability information.
   * 
   * - **isFront**: Specifies whether the Windows patch is a prerequisite patch. This parameter is required only when you process Windows system vulnerabilities. You can ignore this parameter when you process other types of vulnerabilities. Valid values:
   *     - **0**: No.
   *     - **1**: Yes.
   * 
   * > You can process multiple vulnerabilities at a time. Separate multiple pieces of vulnerability information with commas (,). You can call the [DescribeVulList](~~DescribeVulList~~) operation to obtain the vulnerability information.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"name":"alilinux2:2.1903:ALINUX2-SA-2022:0007","uuid":"a3bb82a8-a3bd-4546-acce-45ac34af****","tag":"oval","isFront":0},{"name":"alilinux2:2.1903:ALINUX2-SA-2022:0007","uuid":"98a6fecc-88cd-46f2-8e35-f808a388****","tag":"oval","isFront":0}]
   */
  info?: string;
  /**
   * @remarks
   * The operation to perform on the vulnerability. Valid values:
   * - **vul_fix**: Fixes the vulnerability.
   * - **vul_verify**: Verifies the vulnerability.
   * - **vul_ignore**: Ignores the vulnerability.
   * - **vul_undo_ignore**: Cancels ignoring the vulnerability.
   * - **vul_delete**: Deletes the vulnerability.
   * 
   * This parameter is required.
   * 
   * @example
   * vul_fix
   */
  operateType?: string;
  /**
   * @remarks
   * The reason for ignoring the vulnerability.
   * > This parameter is required only when the operation to perform on the vulnerability is **ignore** (that is, **OperateType** is set to **vul_ignore**).
   * 
   * @example
   * not operate
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the primary account of the member accounts in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 1234567890123456
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of the vulnerability to be processed. Valid values:
   * - **cve**: Linux software vulnerability.
   * - **sys**: Windows system vulnerability.
   * - **cms**: Web-CMS vulnerability.
   * - **emg**: Emergency vulnerability.
   * - **app**: Application vulnerability.
   * - **sca**: Software composition analysis vulnerability.
   * 
   * > You cannot execute vulnerability fix operations for emergency vulnerabilities, application vulnerabilities, or software composition analysis vulnerabilities.
   * 
   * This parameter is required.
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      from: 'From',
      info: 'Info',
      operateType: 'OperateType',
      reason: 'Reason',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      from: 'string',
      info: 'string',
      operateType: 'string',
      reason: 'string',
      resourceDirectoryAccountId: 'number',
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

