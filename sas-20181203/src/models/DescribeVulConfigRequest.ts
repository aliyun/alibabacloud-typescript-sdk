// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the Resource Directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The source IP address of the request.
   * 
   * @example
   * 113.110.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The type of the vulnerability management configuration. By default, configurations of all types are queried. Valid values:
   * - **cve**: Linux software vulnerability
   * - **sys**: Windows system vulnerability
   * - **cms**: Web-CMS vulnerability
   * - **app**: application vulnerability (web scanner)
   * - **emg**: emergency vulnerability
   * - **scanMode**: display real-risk vulnerabilities
   * - **imageVulClean**: vulnerability retention period
   * - **yum**: prioritize Alibaba Cloud repositories for vulnerability fixing
   * 
   * @example
   * cve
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
      resourceDirectoryAccountId: 'string',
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

