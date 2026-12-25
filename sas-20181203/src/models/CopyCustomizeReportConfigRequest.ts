// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CopyCustomizeReportConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The report ID.
   * 
   * > You can call the [DescribeCustomizeReportList](~~DescribeCustomizeReportList~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 492742
   */
  reportId?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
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
   * 59.46.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      reportId: 'ReportId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      reportId: 'number',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

