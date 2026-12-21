// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedCollectorsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of instances to return on the current page. Default value: 20. A value of 0 specifies the default value. A value greater than 100 is processed as 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters instances by name. If this parameter is omitted, instances are not filtered by name.
   * 
   * @example
   * production-otel-collector
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. Do not specify this parameter in the first request. For subsequent requests, use the pagination token returned from the previous response, and keep the account, region, workspace, and filter conditions unchanged. An empty response indicates that no more pages exist. The example only demonstrates the encoding format. Do not construct the token in actual requests.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDptYy0wMTIzNDU2Nzg5YWJjZGVmMDEyMzQ1Njc4OWFiY2RlZg
   */
  nextToken?: string;
  /**
   * @remarks
   * The instance status. Valid values: Creating, Running, Updating, Failed, Deleting, and Deleted. The status returned after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC). The VPC must be the same as that of the vSwitch and security group, and the region must match the instance region.
   * 
   * @example
   * vpc-uf6abcdefghijklmnopqr
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      status: 'status',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      status: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

