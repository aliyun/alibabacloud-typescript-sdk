// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNisInspectionReportStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The end time in the yyyy-MM-ddTHH:mm:ssZ format, which follows the ISO 8601 standard in UTC.
   * 
   * @example
   * 2026-08-18T04:06:43Z
   */
  endTime?: string;
  /**
   * @remarks
   * The category of the inspection plan used by the inspection task.
   * 
   * @example
   * basic
   */
  inspectionProject?: string;
  /**
   * @remarks
   * The ID of the inspection report.
   * 
   * @example
   * nir-2ca527b8de114ba4afb9
   */
  inspectionReportId?: string;
  /**
   * @remarks
   * The ID of the inspection task.
   * 
   * @example
   * ni-8svmpe0yso****r7fh79
   */
  inspectionTaskId?: string;
  /**
   * @remarks
   * The name of the inspection task.
   * 
   * @example
   * Default
   */
  inspectionTaskName?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A7F0D6EC-E19E-58AC-AC9F-08036763960F
   */
  requestId?: string;
  /**
   * @remarks
   * The start time in the yyyy-MM-ddTHH:mm:ssZ format, which follows the ISO 8601 standard in UTC.
   * 
   * @example
   * 2026-08-18T04:00:12Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the inspection report.
   * 
   * @example
   * Finish
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      inspectionProject: 'InspectionProject',
      inspectionReportId: 'InspectionReportId',
      inspectionTaskId: 'InspectionTaskId',
      inspectionTaskName: 'InspectionTaskName',
      requestId: 'RequestId',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      inspectionProject: 'string',
      inspectionReportId: 'string',
      inspectionTaskId: 'string',
      inspectionTaskName: 'string',
      requestId: 'string',
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

