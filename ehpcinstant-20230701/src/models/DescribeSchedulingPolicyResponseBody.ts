// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSchedulingPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The inventory allocation policy.
   * 
   * @example
   * sequential
   */
  allocationPolicy?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-04-17 13:38:37
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the scheduling policy.
   * 
   * @example
   * policy1
   */
  name?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 04F0F334-1335-436C-A1D7-6C044FE73368
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the scheduling policy.
   * 
   * @example
   * policy-xxxx
   */
  schedulingPolicyId?: string;
  /**
   * @remarks
   * The job queue timeout period, in minutes.
   * 
   * @example
   * 10
   */
  timeOut?: number;
  static names(): { [key: string]: string } {
    return {
      allocationPolicy: 'AllocationPolicy',
      createTime: 'CreateTime',
      name: 'Name',
      requestId: 'RequestId',
      schedulingPolicyId: 'SchedulingPolicyId',
      timeOut: 'TimeOut',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allocationPolicy: 'string',
      createTime: 'string',
      name: 'string',
      requestId: 'string',
      schedulingPolicyId: 'string',
      timeOut: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

