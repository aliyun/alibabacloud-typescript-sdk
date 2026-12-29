// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulTargetStatisticsRequest extends $dara.Model {
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The type of the vulnerability to query. Valid values:
   * 
   * - **cve**: Linux vulnerability
   * - **sys**: Windows vulnerability
   * - **cms**: Web-CMS vulnerability
   * - **emg**: Emergency vulnerability
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

