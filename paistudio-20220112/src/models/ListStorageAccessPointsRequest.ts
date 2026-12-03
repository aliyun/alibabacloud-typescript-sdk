// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStorageAccessPointsRequest extends $dara.Model {
  /**
   * @remarks
   * Performs a case-insensitive inclusion match on the NAS Description (the display name of the access point) or AccessPointId. A match on either field is sufficient. Leading and trailing whitespace is removed. If the parameter is omitted or empty, no filtering is applied. The results are filtered before pagination. TotalCount represents the total number of matched items.
   * 
   * @example
   * data
   */
  accessPointName?: string;
  /**
   * @remarks
   * Initially supports BMCPFS file systems. Pass the actual file system ID. Do not pass a mount domain name or URI.
   * 
   * This parameter is required.
   * 
   * @example
   * bmcpfs-290tacda0jlotrqhssi
   */
  fileSystemId?: string;
  /**
   * @remarks
   * Valid values: 1 to 2147483647. Default value: 1. If pagination parameters are omitted, the first page is returned with 100 entries per page.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The specific ARN of the role under the current authenticated account. Wildcards are not allowed.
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

