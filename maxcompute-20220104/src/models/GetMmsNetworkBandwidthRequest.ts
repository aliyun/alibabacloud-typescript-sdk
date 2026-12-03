// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsNetworkBandwidthRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query, specified as a UNIX timestamp in seconds. The value must be greater than the startTime value, and the interval between the start time and the end time cannot exceed 12 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1744276200
   */
  endTime?: number;
  /**
   * @remarks
   * The NetworkLink used by the current user\"s data source, in the format of VPC ID:region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-uf6k8qhqykigh8xv1qbe8:cn-shanghai
   */
  networklink?: string;
  /**
   * @remarks
   * The start time of the query, specified as a UNIX timestamp in seconds. The value must be less than the endTime value, and the interval between the start time and the end time cannot exceed 12 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1744272600
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      networklink: 'networklink',
      startTime: 'startTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      networklink: 'string',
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

