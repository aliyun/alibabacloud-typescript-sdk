// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeChartListRequest extends $dara.Model {
  /**
   * @remarks
   * The language type of the request and response messages. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The project code. Valid values:
   * 
   * - **customize_report**: Custom report.
   * 
   * This parameter is required.
   * 
   * @example
   * customize_report
   */
  projectCode?: string;
  /**
   * @remarks
   * The report ID.
   * 
   * > Call the [DescribeCustomizeReportList](~~DescribeCustomizeReportList~~) operation to obtain this parameter.
   * 
   * @example
   * 720549
   */
  reportId?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      projectCode: 'ProjectCode',
      reportId: 'ReportId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      projectCode: 'string',
      reportId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

