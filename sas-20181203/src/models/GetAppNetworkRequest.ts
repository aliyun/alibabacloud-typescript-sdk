// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppNetworkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this parameter.
   * This parameter is required. If it is not provided, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * cf77xxx
   */
  clusterId?: string;
  /**
   * @remarks
   * The timestamp of the end time. Unit: milliseconds.
   * 
   * > Both **StartTime** and **EndTime** are required. **StartTime** must be earlier than **EndTime**, and the interval between them cannot exceed 7 days. If either parameter is not provided or the requirements are not met, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * 1650470399999
   */
  endTime?: number;
  /**
   * @remarks
   * The timestamp of the start time. Unit: milliseconds.
   * 
   * > Both **StartTime** and **EndTime** are required. **StartTime** must be earlier than **EndTime**, and the interval between them cannot exceed 7 days. If either parameter is not provided or the requirements are not met, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * 1649260800000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      endTime: 'EndTime',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      endTime: 'number',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

