// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDatabaseAccessPointRequest extends $dara.Model {
  /**
   * @remarks
   * The database instance ID.
   * 
   * @example
   * dg-db-n2a285spnpy3****
   */
  dbInstanceId?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The address used to access the database through the host where the gateway resides.
   * 
   * @example
   * 127.0.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The port used to access the database through the host where the gateway resides.
   * 
   * @example
   * 3306
   */
  port?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * gateway
   */
  searchKey?: string;
  /**
   * @remarks
   * The ID of the VPC where the database access point is located.
   * 
   * @example
   * vpc-wz9c473cmu2gg7i7l****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      dbInstanceId: 'DbInstanceId',
      gatewayId: 'GatewayId',
      host: 'Host',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      port: 'Port',
      regionId: 'RegionId',
      searchKey: 'SearchKey',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbInstanceId: 'string',
      gatewayId: 'string',
      host: 'string',
      pageNumber: 'string',
      pageSize: 'string',
      port: 'number',
      regionId: 'string',
      searchKey: 'string',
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

