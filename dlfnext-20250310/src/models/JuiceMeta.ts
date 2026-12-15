// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class JuiceMeta extends $dara.Model {
  /**
   * @remarks
   * The catalog ID.
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * shared training data
   */
  comment?: string;
  /**
   * @remarks
   * The creation time. UNIX timestamp in milliseconds.
   * 
   * @example
   * 1704067200000
   */
  createdAt?: number;
  /**
   * @remarks
   * The data storage directory.
   * 
   * @example
   * oss://example-bucket/db-0123.db/obj_tbl-0123
   */
  location?: string;
  /**
   * @remarks
   * The file system mount address.
   * 
   * @example
   * dlf://example.com:12345/example-volume
   */
  metaAddress?: string;
  /**
   * @remarks
   * The JuiceMeta instance name.
   * 
   * @example
   * fs1
   */
  name?: string;
  /**
   * @remarks
   * The instance status. Valid values: CREATING, RUNNING, CREATE_FAILED, DELETING, and DELETE_FAILED.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-bp1example
   */
  vpcId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-bp1example
   */
  vswitchId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-j
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      comment: 'comment',
      createdAt: 'createdAt',
      location: 'location',
      metaAddress: 'metaAddress',
      name: 'name',
      status: 'status',
      vpcId: 'vpcId',
      vswitchId: 'vswitchId',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      comment: 'string',
      createdAt: 'number',
      location: 'string',
      metaAddress: 'string',
      name: 'string',
      status: 'string',
      vpcId: 'string',
      vswitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

