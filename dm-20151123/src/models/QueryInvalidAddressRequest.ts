// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryInvalidAddressRequest extends $dara.Model {
  /**
   * @remarks
   * The end time. The time span between the start time and the end time cannot exceed 30 days. Format: yyyy-MM-dd.
   * 
   * @example
   * 2019-09-29
   */
  endTime?: string;
  /**
   * @remarks
   * The keyword. If left empty, all invalid addresses are returned.
   * 
   * @example
   * info
   */
  keyWord?: string;
  /**
   * @remarks
   * The number of items to return per request.
   * 
   * @example
   * 100
   */
  length?: number;
  /**
   * @remarks
   * The starting position of the request.
   * 
   * @example
   * e2a6100001#102#1619601108#toaddress@example.com
   */
  nextStart?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time. The time cannot be earlier than 30 days ago. Format: yyyy-MM-dd.
   * 
   * @example
   * 2019-09-29
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      keyWord: 'KeyWord',
      length: 'Length',
      nextStart: 'NextStart',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      keyWord: 'string',
      length: 'number',
      nextStart: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

