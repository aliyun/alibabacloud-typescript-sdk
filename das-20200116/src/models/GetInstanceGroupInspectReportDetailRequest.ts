// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceGroupInspectReportDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the purchased agent.
   * 
   * @example
   * ag-472T0DxtmjIxxxxx
   */
  agentId?: string;
  /**
   * @remarks
   * The O&M report ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 13f52040-5a6e-42c3-bb84-051f5d6d****
   */
  reportId?: string;
  /**
   * @remarks
   * The report type.
   * 
   * @example
   * daily
   */
  reportType?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      reportId: 'ReportId',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      reportId: 'string',
      reportType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

