// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSystemLogRequest extends $dara.Model {
  /**
   * @remarks
   * The end time to query bills of burstable clean bandwidth that are generated before the specified time. This value is a timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1640966400000
   */
  endTime?: number;
  /**
   * @remarks
   * The IP address of the Anti-DDoS instance to query.
   * 
   * > You can call [DescribeInstanceDetails](https://help.aliyun.com/document_detail/91490.html) to query the IP addresses of Anti-DDoS instances.
   * 
   * @example
   * 203.107.XX.XX
   */
  entityObject?: string;
  /**
   * @remarks
   * The type of system logs to query. The value is fixed at **20**, which indicates the billing logs of burstable clean bandwidth.
   * 
   * > You must set this parameter. Otherwise, the call fails.
   * 
   * @example
   * 20
   */
  entityType?: number;
  /**
   * @remarks
   * The page number of the returned page.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of logs to return on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time to query bills of burstable clean bandwidth that are generated after the specified time. This value is a timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1609430400000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      entityObject: 'EntityObject',
      entityType: 'EntityType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      entityObject: 'string',
      entityType: 'number',
      pageNumber: 'number',
      pageSize: 'number',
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

