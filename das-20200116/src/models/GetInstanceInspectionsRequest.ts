// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceInspectionsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the task. The value is a UNIX timestamp in milliseconds.
   * > The end time must be later than the start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1655427625000
   */
  endTime?: string;
  /**
   * @remarks
   * The database engine. Valid values:
   * 
   * - **MySQL**
   * - **Redis**
   * - **PolarDB MySQL**
   * 
   * This parameter is required.
   * 
   * @example
   * MySQL
   */
  engine?: string;
  /**
   * @remarks
   * The database service to which the instance belongs. Valid values:
   * 
   * * **RDS**: cloud instances.
   * * **ECS**: self-managed instances on ECS instances.
   * * **IDC**: self-managed instances in data centers.
   * 
   * > IDC refers to a user data center.
   * 
   * This parameter is required.
   * 
   * @example
   * RDS
   */
  instanceArea?: string;
  /**
   * @remarks
   * The page number. The value must be an integer greater than 0 and less than or equal to the maximum value of the Integer data type. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: string;
  /**
   * @remarks
   * The maximum number of entries per page. Default value: 10.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek2eil6npi****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The filter conditions. You can filter data based on the following conditions:
   * 
   * - To filter by a single instance ID, use the following format: {"InstanceId":"Instance ID"}.
   * - To filter by multiple instance IDs, use the following format: {"InstanceIds":["Instance ID 1","Instance ID 2"]}. Separate multiple instance IDs with commas (,).
   * - To filter by the region where the instance is located, use the following format: {"region":"Region ID"}.
   * 
   * @example
   * {"InstanceId":"rm-bp10usoc1erj7****"}
   */
  searchMap?: string;
  /**
   * @remarks
   * The start time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1655416825000
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      engine: 'Engine',
      instanceArea: 'InstanceArea',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      resourceGroupId: 'ResourceGroupId',
      searchMap: 'SearchMap',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      engine: 'string',
      instanceArea: 'string',
      pageNo: 'string',
      pageSize: 'string',
      resourceGroupId: 'string',
      searchMap: 'string',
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

