// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStorageAccessPointsRequest extends $dara.Model {
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * data
   */
  accessPointName?: string;
  /**
   * @remarks
   * The file system ID.
   * 
   * This parameter is required.
   * 
   * @example
   * bmcpfs-290tacda0jlotrqhssi
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of items per page.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The ARN of the role.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1042612830144667:role/cpfs-ap-root-role
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      accessPointName: 'AccessPointName',
      fileSystemId: 'FileSystemId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      roleArn: 'RoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPointName: 'string',
      fileSystemId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      roleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

