// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSuspiciousOverallConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * 39.161.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The switch type. Valid values:
   * 
   * - **auto_breaking**: Anti-virus.
   * - **ransomware_breaking**: Anti-ransomware (decoy capture).
   * - **webshell_cloud_breaking**: Web shell connection defense.
   * - **alinet**: Malicious network behavior defense.
   * - **k8s_log_analysis**: Container K8s threat detection.
   * - **alisecguard**: Client self-protection defense mode.
   * 
   * This parameter is required.
   * 
   * @example
   * auto_breaking
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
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

