// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyVulTargetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable or disable vulnerability detection. Valid values:
   * 
   * - **on**: Enables vulnerability detection.
   * - **off**: Disables vulnerability detection.
   * 
   * This parameter is required.
   * 
   * @example
   * off
   */
  config?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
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
   * The type of vulnerability detection to configure. Valid values:
   * 
   * - **cve**: Linux software vulnerability
   * - **sys**: Windows system vulnerability
   * - **cms**: Web-CMS vulnerability
   * - **emg**: Emergency vulnerability
   * 
   * This parameter is required.
   * 
   * @example
   * cve
   */
  type?: string;
  /**
   * @remarks
   * The UUID of the server to configure.
   * 
   * This parameter is required.
   * 
   * @example
   * inet-7c676676-06fa-442e-90fb-b802e5d6****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      type: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

