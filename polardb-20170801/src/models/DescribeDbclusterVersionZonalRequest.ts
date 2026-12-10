// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDBClusterVersionZonalRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * > Note: This parameter only accepts the ID of a PolarDB on ENS cluster. It does not apply to common PolarDB cluster IDs. You can call the DescribeDBClustersZonal operation to query the ID of an edge cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to return the latest version information or the list of upgradable versions. Valid values:
   * 
   * - LATEST_VERSION: queries the latest version information.
   * 
   * - AVAILABLE_VERSION: queries the list of upgradable versions.
   * 
   * @example
   * LATEST_VERSION
   */
  describeType?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      describeType: 'DescribeType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      describeType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

