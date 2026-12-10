// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedCollectorsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of instances to return per page. Default value: 20. A value of 0 indicates the default value. A value greater than 100 is treated as 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters instances by name. If you omit this parameter, instances are not filtered by name.
   * 
   * @example
   * production-otel-collector
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. Do not specify this parameter in the first request. For subsequent requests, use the nextToken value returned from the previous response. Make sure that the account, region, workspace, and filter conditions remain the same. An empty response indicates that no more pages exist. The example only demonstrates the encoding format. Do not manually construct the token for actual requests.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDptYy0wMTIzNDU2Nzg5YWJjZGVmMDEyMzQ1Njc4OWFiY2RlZg
   */
  nextToken?: string;
  /**
   * @remarks
   * The instance status. Valid values: Creating, Running, Updating, Failed, Deleting, and Deleted. A status returned after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC). The VPC must be the same as the VPC to which the vSwitch and security group belong, and the region must be the same as the region of the instance.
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

