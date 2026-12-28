// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntelligentGuardTaskInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the protection type, which is used to filter instances that have protection records of this type. The returned list of protection statuses may still include other protection types for the instance.
   * 
   * @example
   * NetOutRatePercentageRaise
   */
  guardType?: string;
  /**
   * @remarks
   * The ID of the protected instance, which is used to filter the specific instance.
   * 
   * @example
   * eip-bp1example00000000000
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number to return. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of instance IDs to return per page. The instance IDs are deduplicated before pagination. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID (UUID) of the intelligent protection task, which is used to filter the instances protected by the task.
   * 
   * @example
   * 2fdcdb67-1d4c-4182-b5fe-0c13bb870ec4
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      guardType: 'GuardType',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      guardType: 'string',
      instanceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

