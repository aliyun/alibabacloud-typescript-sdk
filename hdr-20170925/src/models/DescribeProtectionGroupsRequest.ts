// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters protection groups by replication direction. You can specify multiple values separated by commas or use a JSON array string. Valid values:
   * - FORWARD: Forward replication from production to disaster recovery.
   * - REVERSED: Reverse replication from disaster recovery to production.
   * 
   * @example
   * FORWARD,REVERSED
   */
  directions?: string;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * @example
   * pg-0006k0i2oc2uokiikou2
   */
  groupId?: string;
  /**
   * @remarks
   * The name of the protection group. The name must be 2 to 128 characters in length.
   * 
   * @example
   * PG-hkg-example
   */
  name?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The Settings of the number of entries per page in a paging query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the peer cloud site.
   * 
   * @example
   * uniq
   */
  remoteCloudId?: string;
  /**
   * @remarks
   * Filters protection groups by replication technology type. You can specify multiple values separated by commas or use a JSON array string. Valid values:
   * - hdr_ebs: Cloud disk asynchronous replication.
   * - hdr_cdp: Continuous replication.
   * 
   * @example
   * hdr_ebs,hdr_cdp
   */
  replicationTypes?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * Filters protection groups by disaster recovery type. You can specify multiple values separated by commas or use a JSON array string. Valid values:
   * - zone2zone: Cross-zone disaster recovery.
   * - cloud2cloud: Cross-region disaster recovery.
   * - cross2cloud: Cross-cloud disaster recovery.
   * - onpremise2cloud: On-premises to Alibaba Cloud.
   * 
   * @example
   * zone2zone,cloud2cloud
   */
  sitePairTypes?: string;
  /**
   * @remarks
   * Filters protection groups by status. You can specify multiple values separated by commas or use a JSON array string. For more information about valid values, see the description of the Status field for protection groups.
   * 
   * @example
   * replicating,failovered
   */
  statuses?: string;
  static names(): { [key: string]: string } {
    return {
      directions: 'Directions',
      groupId: 'GroupId',
      name: 'Name',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      remoteCloudId: 'RemoteCloudId',
      replicationTypes: 'ReplicationTypes',
      sitePairId: 'SitePairId',
      sitePairTypes: 'SitePairTypes',
      statuses: 'Statuses',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directions: 'string',
      groupId: 'string',
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      remoteCloudId: 'string',
      replicationTypes: 'string',
      sitePairId: 'string',
      sitePairTypes: 'string',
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

