// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetIndexMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The core data object of the response.
   * 
   * **pipelineCommercialType** (String): The knowledge base edition.
   * 
   * - standard: Standard Edition.
   * 
   * - enterprise: Ultimate Edition.
   * 
   * **storageMonitorData** (Object): The storage monitoring data of the knowledge base.
   * 
   * - indexStorageLimit (Number): The index storage quota of the knowledge base, in GB.
   * 
   * - indexStorageUsage (Number): The current index storage usage of the knowledge base, in GB.
   * 
   * **pipelineCommercialCu** (Integer): The RCU of the Ultimate Edition knowledge base, such as 2.
   * 
   * **qpsMonitorData** (Object): The retrieve (QPS) aggregation monitoring data of the knowledge base over the entire query period.
   * 
   * - peakQps (Integer): The peak QPS over the entire period.
   * 
   * - totalRequests (Integer): The total number of requests over the entire period.
   * 
   * - avgQpsOfActiveSeconds (Number): The average QPS of all active seconds (seconds with invoke operations) over the entire period.
   * 
   * - monitorData (Array): The detailed monitoring data array divided by time windows. Each object in the array represents the statistics information of a time window.
   * 
   * 
   *     <details>
   *     <summary>Sub property</summary>
   *     
   *     - successData (Object): The statistics information of successful requests within the window.
   * 
   *     - limitData (Object): The statistics information of throttled requests within the window.
   * 
   *     - failData (Object): The statistics information of failed invoke operations within the window.
   * 
   *     - peakQpsInWindowRange (Integer): The total peak QPS (successful + throttled + failed) within the window.
   * 
   *     - totalRequests (Integer): The total number of requests (successful + throttled + failed) within the window.
   * 
   *     - windowRange (Integer): The start time of the time window (UNIX timestamp in seconds).
   * 
   *     - windowRangeEnd (Integer): The end time of the time window (UNIX timestamp in seconds).
   * 
   *     - avgQpsOfActiveSeconds (Number): The average QPS of active seconds within the window.
   * 
   *     **The internal structures of successData, limitData, and failData are identical, as follows:**
   * 
   *     - peakQpsInWindowRange (Integer): The peak QPS for the corresponding status.
   * 
   *     - totalRequests (Integer): The total number of requests for the corresponding status.
   * 
   *     - avgQpsOfActiveSeconds (Number): The average QPS of active seconds for the corresponding status.
   * 
   *     </details>
   * 
   * @example
   * {
   *     "code": "Success",
   *     "status_code": 200,
   *     "data": {
   * "pipelineCommercialType": "standard",       "storageMonitorData": Object{...},
   *         "qpsMonitorData": Object{...}
   *     },
   *     "success": true,
   *     "message": "success",
   *     "request_id": "65d34b79-b97e-478e-a0a3-xxx",
   *     "status": "SUCCESS"
   * }
   */
  data?: any;
  /**
   * @remarks
   * The status message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 778C0B3B-xxxx-5FC1-A947-36EDD13606AB
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned by the operation.
   * 
   * @example
   * SUCCESS
   */
  status?: number;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'any',
      message: 'string',
      requestId: 'string',
      status: 'number',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

