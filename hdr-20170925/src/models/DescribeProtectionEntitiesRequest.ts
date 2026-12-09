// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionEntitiesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * @example
   * pg-0000000000001
   */
  groupId?: string;
  /**
   * @remarks
   * The instance ID of the production instance.
   * 
   * @example
   * i-000000001
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the production instance.
   * 
   * @example
   * iz001
   */
  instanceName?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The instance ID of the protected instance.
   * 
   * @example
   * pi-0000000000001
   */
  protectionInstanceId?: string;
  /**
   * @remarks
   * The instance status of the protected instances. Refer to the output.
   * 
   * @example
   * replicating
   */
  statuses?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protectionInstanceId: 'ProtectionInstanceId',
      statuses: 'Statuses',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      instanceId: 'string',
      instanceName: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      protectionInstanceId: 'string',
      statuses: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

