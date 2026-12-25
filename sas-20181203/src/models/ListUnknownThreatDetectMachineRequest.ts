// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUnknownThreatDetectMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The status of the alert event. Valid values:
   * - **1**: pending
   * - **2**: ignored
   * - **4**: confirmed
   * - **8**: marked as false positive
   * - **16**: processing
   * - **32**: resolved
   * - **64**: expired
   * - **604**: marked as false positive by the system
   * 
   * @example
   * 1
   */
  eventStatus?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The name or IP address of the server.
   * 
   * @example
   * test-ecs
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The running status of the server. Valid values:
   * 
   * - **monitoring**: alerting
   * - **blocking**: blocking
   * - **studying**: learning
   * - **study_finish**: learning completed
   * 
   * @example
   * studying
   */
  status?: string;
  /**
   * @remarks
   * The whitelist mode. Valid values:
   * 
   * - **hash**: process hash
   * - **path**: process path
   * 
   * @example
   * hash
   */
  studyMode?: string;
  /**
   * @remarks
   * The end time of the time range when the model was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1768891966346
   */
  studyTimeEnd?: number;
  /**
   * @remarks
   * The start time of the time range when the model was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1768891966344
   */
  studyTimeStart?: number;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * d2d94e8b-bb25-4744-8004-1e08a53c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      eventStatus: 'EventStatus',
      pageSize: 'PageSize',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
      studyMode: 'StudyMode',
      studyTimeEnd: 'StudyTimeEnd',
      studyTimeStart: 'StudyTimeStart',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      eventStatus: 'number',
      pageSize: 'number',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'string',
      studyMode: 'string',
      studyTimeEnd: 'number',
      studyTimeStart: 'number',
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

