// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProcessListRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp11q28kvl688****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The filter keyword. Currently, only **SELECT** is supported.
   * 
   * @example
   * SELECT
   */
  keyword?: string;
  /**
   * @remarks
   * The sorting rule in JSON format. Example: `[{"Field":"Time","Type":"Desc" },{ "Field":"User", "Type":"Asc" }]`. Parameters:
   * - **Field**: The name of the field by which to sort. Valid values: Time, User, Host, and DB.
   * - **Type**: The sort order. **Desc** indicates descending order, and **Asc** indicates ascending order.
   * 
   * @example
   * [ { "Field":"Time","Type":"Desc" },  { "Field":"User", "Type":"Asc" }]
   */
  order?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number. Valid values: integers greater than 0 and up to the maximum value of the Integer data type. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * - **30** (default)
   * - **50**
   * - **100**
   * 
   * @example
   * 30
   */
  pageSize?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Filters queries by running time and displays queries whose running time is greater than the specified value. Unit: seconds.
   * 
   * @example
   * 5
   */
  runningTime?: number;
  /**
   * @remarks
   * Specifies whether to display the complete SQL statement. Valid values:
   * - **True**: Displays the complete SQL statement.
   * - **False**: Displays only the first 100 characters of the SQL statement.
   * 
   * > Default value: false.
   * 
   * @example
   * True
   */
  showFull?: boolean;
  /**
   * @remarks
   * Filters queries by username.
   * 
   * @example
   * test
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      keyword: 'Keyword',
      order: 'Order',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      runningTime: 'RunningTime',
      showFull: 'ShowFull',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      keyword: 'string',
      order: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      runningTime: 'number',
      showFull: 'boolean',
      user: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

