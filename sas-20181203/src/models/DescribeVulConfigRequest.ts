// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulConfigRequest extends $dara.Model {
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
   * - **app**: Application vulnerability (web scanner)
   * - **emg**: Emergency vulnerability
   * - **scanMode**: Show actual risk vulnerabilities
   * - **imageVulClean**: Vulnerability retention period
   * - **yum**: Prioritize Alibaba Cloud repositories for vulnerability fixing
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

