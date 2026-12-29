// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyVulConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use different tokens for different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to enable or disable vulnerability detection. Valid values:
   * 
   * - **on**: Enables vulnerability detection.
   * - **off**: Disables vulnerability detection.
   * 
   * > If the type is real risk, valid values:
   * > - **real**: Real-risk vulnerabilities.
   * > - **all**: All vulnerabilities.
   * 
   * @example
   * on
   */
  config?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. Valid values:
   * - true: Performs only a dry run and does not perform the actual operation.
   * - false: Performs the actual operation.
   */
  dryRun?: boolean;
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The type of vulnerability to modify. Valid values:
   * 
   * - **cve**: Linux vulnerability.
   * - **sys**: Windows vulnerability.
   * - **cms**: Web-CMS vulnerability.
   * - **emg**: Emergency vulnerability.
   * - **app**: Application vulnerability.
   * - **yum**: YUM/APT source configuration.
   * - **scanMode**: Real risk.
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      config: 'Config',
      dryRun: 'DryRun',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      config: 'string',
      dryRun: 'boolean',
      resourceDirectoryAccountId: 'string',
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

