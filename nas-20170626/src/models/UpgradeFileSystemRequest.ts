// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeFileSystemRequest extends $dara.Model {
  /**
   * @remarks
   * The capacity of the file system after the expansion.
   * 
   * The new capacity must be greater than the original capacity of the file system. Unit: GiB.
   * 
   * @example
   * 100
   */
  capacity?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, and you must make sure that the value is unique among different requests.
   * 
   * The client token can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request.
   * 
   * A dry run checks whether the parameters are valid and whether resources are available. The system does not actually perform the operation or generate fees.
   * 
   * Valid values:  
   * - true: performs a dry run. The system checks the required parameters, request format, service limits, and NAS resource availability. If the request fails the dry run, an error message is returned. If the request passes the dry run, the HTTP status code 200 is returned and the FileSystemId parameter is empty.  
   * - false (default): sends a normal request and directly creates the instance after the request passes the check.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the file system.
   * 
   * - Extreme NAS: The ID must start with `extreme-`, such as extreme-0015\*\*\*\*.
   * - CPFS: The ID must start with `cpfs-`, such as cpfs-125487\*\*\*\*.
   * 
   * This parameter is required.
   * 
   * @example
   * extreme-0015****
   */
  fileSystemId?: string;
  /**
   * @remarks
   * The read cache capacity.
   * 
   * @example
   * 11264
   */
  readCacheCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      capacity: 'Capacity',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      fileSystemId: 'FileSystemId',
      readCacheCapacity: 'ReadCacheCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capacity: 'number',
      clientToken: 'string',
      dryRun: 'boolean',
      fileSystemId: 'string',
      readCacheCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

