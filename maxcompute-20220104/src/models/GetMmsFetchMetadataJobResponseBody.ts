// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsFetchMetadataJobResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the metadata synchronization ended. The format is YYYY-MM-DD HH:mm:ss, and the time zone is the same as the default time zone of the JVM in the server runtime environment.
   * 
   * @example
   * 2024-12-16 19:10:07
   */
  endTime?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * unexpected exception
   */
  errorMsg?: string;
  /**
   * @remarks
   * The ID of the asynchronous task.
   * 
   * @example
   * 1000002
   */
  id?: number;
  /**
   * @remarks
   * The metadata synchronization progress. Valid values: 1 to 10000.
   * 
   * @example
   * 5000
   */
  progress?: number;
  /**
   * @remarks
   * The metadata synchronization result.
   * 
   * @example
   * {"databases":5,"tables":75,"partitions":215}
   */
  result?: string;
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * 2000015
   */
  sourceId?: number;
  /**
   * @remarks
   * The time when the metadata synchronization started. The format is YYYY-MM-DD HH:mm:ss, and the time zone is the same as the default time zone of the JVM in the server runtime environment.
   * 
   * @example
   * 2024-12-16 19:09:37
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the asynchronous node for metadata synchronization.
   * 
   * @example
   * SCAN_DOING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      errorMsg: 'errorMsg',
      id: 'id',
      progress: 'progress',
      result: 'result',
      sourceId: 'sourceId',
      startTime: 'startTime',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      errorMsg: 'string',
      id: 'number',
      progress: 'number',
      result: 'string',
      sourceId: 'number',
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

export class GetMmsFetchMetadataJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetMmsFetchMetadataJobResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 5CA6292A-E301-5CD8-B4E2-AF060F99147B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetMmsFetchMetadataJobResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

