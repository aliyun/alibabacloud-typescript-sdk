// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperationCustomizeReportChartRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the report chart configurations. Separate multiple IDs with commas.
   * > You can call the [DescribeChartList](~~DescribeChartList~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * CID_VUL_SUMMARY,CID_VUL_TREND,CID_VUL_OPERATION_TREND,CID_BASELINE_CHECK_SUMMARY,CID_BASELINE_CHECK_TREND,CID_BASELINE_CHECK_OPERATION_TREND
   */
  chartIds?: string;
  /**
   * @remarks
   * The report ID.
   * > You can call the [DescribeCustomizeReportList](~~DescribeCustomizeReportList~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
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
  static names(): { [key: string]: string } {
    return {
      chartIds: 'ChartIds',
      reportId: 'ReportId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chartIds: 'string',
      reportId: 'number',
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

