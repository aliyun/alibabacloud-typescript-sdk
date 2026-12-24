// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateSuspiciousTargetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 1766185894104675
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The parameters for configuring proactive defense for servers. This includes the following parameters:
   * 
   * - **targetType**: The dimension of the defense configuration. Currently, only the UUID dimension is supported. Set the value to **uuid**.
   * - **target**: The UUID of the server for which you want to configure proactive defense.
   * - **flag**: Specifies whether to enable or disable proactive defense for the server. Valid values: **add** (enable) and **del** (disable).
   * 
   * This parameter is required.
   * 
   * @example
   * "[{"targetType":"uuid","target":"0585f81a-dd84-4ddf-9971-f59d12345678","flag":"add"},{"targetType":"uuid","target":"01acfd9d-e6a4-4e61-b9eb-aae012345678","flag":"add"},{"targetType":"uuid","target":"04a0e735-ad32-4835-b635-045812345678","flag":"add"}]"
   */
  targetOperations?: string;
  /**
   * @remarks
   * Specifies the dimension for managing proactive defense. Currently, only the server UUID dimension is supported. Valid value: **uuid**.
   * 
   * This parameter is required.
   * 
   * @example
   * uuid
   */
  targetType?: string;
  /**
   * @remarks
   * Specifies the type of proactive defense. Valid values:
   * - **auto_breaking**: Automatic blocking.
   * - **webshell_cloud_breaking**: Web shell connection defense.
   * - **alinet**: Malicious network behavior defense.
   * - **ransomware_breaking**: Anti-ransomware (bait capture).
   * - **alisecguard**: Client self-protection.
   * 
   * This parameter is required.
   * 
   * @example
   * auto_breaking
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      targetOperations: 'TargetOperations',
      targetType: 'TargetType',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      targetOperations: 'string',
      targetType: 'string',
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

