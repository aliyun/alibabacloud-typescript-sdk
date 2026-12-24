// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateSuspiciousOverallConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The switch status. Valid values:
   * 
   * - **on**: Enabled
   * - **off**: Disabled
   * 
   * This parameter is required.
   * 
   * @example
   * off
   */
  config?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to configure assets. Default value: **false**. Valid values:
   * - **true**: Yes
   * - **false**: No
   * > This value takes effect only when **Config** is set to **on**.
   * 
   * @example
   * true
   */
  noTargetAsOn?: boolean;
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * 222.178.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The switch type. Valid values:
   * 
   * - **auto_breaking**: Anti-virus
   * - **ransomware_breaking**: Anti-ransomware (bait capture)
   * - **webshell_cloud_breaking**: Web shell connection defense
   * - **alinet**: Malicious network behavior defense
   * - **k8s_log_analysis**: Container Kubernetes threat detection
   * - **alisecguard**: Client self-protection defense mode
   * 
   * This parameter is required.
   * 
   * @example
   * k8s_log_analysis
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      lang: 'Lang',
      noTargetAsOn: 'NoTargetAsOn',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      lang: 'string',
      noTargetAsOn: 'boolean',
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

